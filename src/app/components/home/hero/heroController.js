import { ITEMS, LAYOUTS, MOBILE_MQ, MOBILE_PAD } from "./heroData";

const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// Loaded lazily from HeroScroll.js. Drives the whole hero from one number,
// `p` (0 = chaos, 1 = system), derived from scroll progress through the pinned
// section. Pinning itself is CSS `position: sticky` — no scroll-jacking.
export async function initHero(root) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mq = window.matchMedia(MOBILE_MQ);

  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => [...root.querySelectorAll(sel)];

  const stage = q(".ch-stage");
  const sticky = q(".ch-sticky");
  const layer = q(".ch-layer");
  const grid = q(".ch-grid");
  const chip = q("#ch-chip");
  const panel = q("#ch-panel");
  const metrics = q("#ch-metrics");
  const bar = q("#ch-bar");
  const hint = q("#ch-hint");
  const scrub = q("#ch-scrub");
  const outA = qa(".fa");
  const outB = qa(".fb");
  const items = qa(".ch-item").map((el) => ({
    el,
    i: Number(el.dataset.i),
    m: el.querySelector(".ch-m"),
    c: el.querySelector(".ch-c"),
  }));

  let V = LAYOUTS.desktop;
  let item = "d";

  // Scales the stage to the viewport. On mobile the pipeline nodes also follow
  // the site gutter (same maths as --ch-left / --ch-w in hero-chaos.css) so they
  // sit inside the full-width panel at any phone size.
  const fit = () => {
    const mobile = mq.matches;
    const base = mobile ? LAYOUTS.mobile : LAYOUTS.desktop;
    const s = Math.min(window.innerWidth / base.stageW, sticky.clientHeight / base.stageH);
    stage.style.transform = `scale(${s})`;
    item = mobile ? "m" : "d";
    if (mobile) {
      const left = (MOBILE_PAD - (window.innerWidth - base.stageW * s) / 2) / s;
      const nodeW = (base.stageW - 2 * left - 32) / 2;
      V = { ...base, colX: [left + 12, left + 12 + nodeW + 8], nodeW };
    } else {
      V = base;
    }
    lastP = -1;
  };

  let lastP = -1;
  let aHidden = null;
  let bHidden = null;
  let lastHint = "";
  let flowOn = null;

  function render(p, now) {
    const mobile = item === "m";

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
    const mo = smooth(0.78, 1, p);
    metrics.style.opacity = mo;
    metrics.style.transform = `translateY(${(mobile ? 14 : 20) * (1 - mo)}px)`;
    bar.style.transform = `scaleX(${p})`;

    const text = p > 0.5 ? (mobile ? "Back to the chaos" : "Scroll back to the chaos") : "Scroll to sort it out";
    if (text !== lastHint) {
      hint.textContent = text;
      lastHint = text;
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
    return () => window.removeEventListener("resize", onResize);
  }

  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  // Phone URL bars resize the viewport mid-scroll; don't re-measure for that.
  ScrollTrigger.config({ ignoreMobileResize: true });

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

  const onScrub = () => {
    window.scrollTo({ top: p > 0.5 ? st.start : st.end, behavior: "smooth" });
  };
  scrub.addEventListener("click", onScrub);

  const onLayoutChange = () => {
    fit();
    ScrollTrigger.refresh();
  };
  mq.addEventListener("change", onLayoutChange);
  window.addEventListener("resize", fit);

  fit();
  render(p, performance.now());
  root.dataset.ready = "1";

  return () => {
    gsap.ticker.remove(tick);
    st.kill();
    io.disconnect();
    scrub.removeEventListener("click", onScrub);
    mq.removeEventListener("change", onLayoutChange);
    window.removeEventListener("resize", fit);
  };
}
