import { ITEMS, LAYOUTS, MOBILE_MQ, MOBILE_PAD } from "./heroData";

const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// Loaded lazily from HeroScroll.js. Draws the whole hero from one number, `p`
// (0 = chaos, 1 = system). Desktop derives `p` from scroll progress through the
// pinned section (CSS `position: sticky`, no scroll-jacking). Phones play it once
// on a timer instead, because scroll-linked animation shakes there.
const HOLD_MS = 1100; // time to read the mess before it sorts itself
const RUN_MS = 2200;

export async function initHero(root) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia(MOBILE_MQ).matches;

  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => [...root.querySelectorAll(sel)];

  const stage = q(".ch-stage");
  const sticky = q(".ch-sticky");
  const layer = q(".ch-layer");
  const grid = q(".ch-grid");
  const chip = q("#ch-chip");
  const panel = q("#ch-panel");
  const metrics = q("#ch-metrics");
  const outA = qa(".fa");
  const outB = qa(".fb");
  const items = qa(".ch-item").map((el) => ({
    el,
    i: Number(el.dataset.i),
    m: el.querySelector(".ch-m"),
    c: el.querySelector(".ch-c"),
  }));

  let V = mobile ? LAYOUTS.mobile : LAYOUTS.desktop;
  const item = mobile ? "m" : "d";

  // Desktop scales the whole stage to the viewport. On phones CSS scales the
  // animation block, and the pipeline nodes follow the page gutter (same maths as
  // --ch-left / --ch-w in hero-chaos.css) so they sit inside the panel.
  const fit = () => {
    if (mobile) {
      const base = LAYOUTS.mobile;
      const left = MOBILE_PAD / (stage.clientWidth / base.stageW);
      const nodeW = (base.stageW - 2 * left - 32) / 2;
      V = { ...base, colX: [left + 12, left + 12 + nodeW + 8], nodeW };
    } else {
      const base = LAYOUTS.desktop;
      const s = Math.min(window.innerWidth / base.stageW, sticky.clientHeight / base.stageH);
      stage.style.transform = `scale(${s})`;
    }
    lastP = -1;
  };

  // Removes everything written to the DOM, so the other layout starts clean.
  const reset = () => {
    const written = [stage, grid, chip, panel, metrics, ...outA, ...outB, ...items.flatMap((it) => [it.m, it.c])];
    written.forEach((n) => {
      n.style.transform = "";
      n.style.opacity = "";
    });
    items.forEach(({ el }) => {
      el.style.transform = "";
      el.style.width = "";
      el.style.height = "";
    });
    layer.style.removeProperty("--f");
    root.removeAttribute("data-flow");
    delete root.dataset.ready;
  };

  let lastP = -1;
  let aHidden = null;
  let bHidden = null;
  let flowOn = null;

  function render(p, now) {
    for (const { el, i, m, c } of items) {
      const cfg = ITEMS[i][item];
      if (!cfg) continue;
      const e = ease(clamp((p - cfg.o * V.stagger) / V.span));
      const wob = reduce ? 0 : 1 - e;
      const [cx, cy, cw, ch, cr] = cfg.c;
      const x = lerp(cx, V.colX[cfg.s[0]], e);
      const y = lerp(cy, V.rowY[cfg.s[1]], e) + wob * Math.sin(now / 700 + i * 1.7) * V.wobY;
      const rot = lerp(cr, 0, e) + wob * Math.sin(now / 900 + i) * V.wobR;
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg)`;
      el.style.width = `${lerp(cw, V.nodeW, e)}px`;
      el.style.height = `${lerp(ch, V.nodeH, e)}px`;
      m.style.opacity = 1 - smooth(0.3, 0.6, e);
      c.style.opacity = smooth(0.45, 0.8, e);
    }

    const aO = 1 - smooth(0.3, 0.5, p);
    const bO = smooth(0.5, 0.72, p);
    const shift = mobile ? 12 : 16;
    for (const n of outA) {
      n.style.opacity = aO;
      n.style.transform = `translateY(${-shift * (1 - aO)}px)`;
    }
    for (const n of outB) {
      n.style.opacity = bO;
      n.style.transform = `translateY(${shift * (1 - bO)}px)`;
    }
    // Only touch aria-hidden when the active headline actually changes.
    if (aHidden !== aO < 0.5 || bHidden !== bO < 0.5) {
      aHidden = aO < 0.5;
      bHidden = bO < 0.5;
      outA.forEach((n) => n.setAttribute("aria-hidden", String(aHidden)));
      outB.forEach((n) => n.setAttribute("aria-hidden", String(bHidden)));
    }

    chip.style.opacity = 1 - smooth(0.08, 0.3, p);
    panel.style.opacity = smooth(0.55, 0.85, p);
    grid.style.opacity = 0.25 + 0.75 * smooth(0.5, 1, p);
    const f = smooth(0.75, 0.95, p);
    layer.style.setProperty("--f", f);
    if (flowOn !== f > 0) {
      flowOn = f > 0;
      root.toggleAttribute("data-flow", flowOn);
    }
    // On phones the results sit below the animation and are simply always there.
    if (!mobile) {
      const mo = smooth(0.78, 1, p);
      metrics.style.opacity = mo;
      metrics.style.transform = `translateY(${20 * (1 - mo)}px)`;
    }
  }

  // Reduced motion: no pinning (CSS) and no motion — show the finished system.
  if (reduce) {
    fit();
    render(1, 0);
    root.dataset.ready = "1";
    const onResize = () => {
      fit();
      render(1, 0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      reset();
    };
  }

  // Phones: play once, starting when the animation is on screen.
  if (mobile) {
    let progress = 0;
    let frame = 0;
    let started = 0;
    const step = (now) => {
      started ||= now;
      progress = clamp((now - started - HOLD_MS) / RUN_MS);
      render(progress, now);
      frame = progress < 1 ? requestAnimationFrame(step) : 0;
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    // Only a width change matters; the sliding URL bar also fires resize.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      fit();
      render(progress, performance.now());
    };

    fit();
    render(0, 0);
    root.dataset.ready = "1";
    seen.observe(q(".ch-visual"));
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", onResize);
      reset();
    };
  }

  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  let target = 0;
  let p = 0;
  let visible = true;

  const st = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: () => `+=${Math.max(1, root.offsetHeight - sticky.offsetHeight)}`,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      target = self.progress;
    },
    onRefresh: (self) => {
      target = self.progress;
    },
  });
  target = st.progress;
  p = target;

  const tick = (time, deltaTime) => {
    if (!visible) return;
    const settled = Math.abs(target - p) < 0.0004;
    if (settled) p = target;
    else p += (target - p) * (1 - Math.pow(1 - V.smooth, deltaTime / 16.67));
    // Items float until fully sorted; after that, only re-render on change.
    if (p >= 0.999 && p === lastP) return;
    render(p, time * 1000);
    lastP = p;
  };
  gsap.ticker.add(tick);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(root);

  window.addEventListener("resize", fit);

  fit();
  render(p, performance.now());
  root.dataset.ready = "1";

  return () => {
    gsap.ticker.remove(tick);
    st.kill();
    io.disconnect();
    window.removeEventListener("resize", fit);
    reset();
  };
}
