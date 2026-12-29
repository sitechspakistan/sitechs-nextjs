// The hero scene as one timeline, built with the browser's own animations (no
// library). Only transform, opacity and clip-path change, so it stays light.
//
// Every track lists [time, styles, easing to the next step]. The times are
// steps along the scroll, from 0 to LENGTH, not seconds.
const LENGTH = 9.2;
const SMOOTH = "cubic-bezier(0.45, 0, 0.55, 1)";
const POP = "cubic-bezier(0.34, 1.5, 0.64, 1)"; // goes slightly past, then settles

const FLAT = 0.56; // height of a sheet lying down
const CLOSE = 5.9; // the stack starts to close

// Sizes that depend on the stage, in pixels from its middle.
function measure(stage, site) {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const small = width < 520;
  const sheet = Math.min(small ? width * 0.43 : 330, width * 0.43, height * 0.5);
  const sheetWidth = sheet * 1.188; // once turned 45 degrees
  const sheetHeight = sheet * 0.665;
  const gap = Math.min(small ? 74 : 78, (height - 96 - sheetHeight) / 6);
  const x = -width / 2 + sheetWidth / 2 + (small ? 10 : width * 0.05);
  return {
    sheet,
    x,
    level: (i) => (i - 3) * gap + (small ? 16 : 20),
    labelX: x + sheetWidth / 2 + (small ? 2 : 10),
    siteScale: sheet / site.offsetWidth,
    namesOnly: small || gap < 43,
  };
}

const place = (x, y, scaleY = FLAT) => ({
  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scaleY(${scaleY})`,
});

export function buildTimeline(stage) {
  const all = (selector) => [...stage.querySelectorAll(selector)];
  const [site] = all(".hero-site");
  const { sheet, x, level, labelX, siteScale, namesOnly } = measure(stage, site);
  const animations = [];

  const track = (element, steps) => {
    const frames = steps.map(([time, styles, easing = SMOOTH]) => ({ offset: time / LENGTH, easing, ...styles }));
    const animation = element.animate([{ ...frames[0], offset: 0 }, ...frames, { ...frames.at(-1), offset: 1 }], {
      duration: LENGTH,
      fill: "both",
    });
    animation.pause();
    animations.push(animation);
  };
  const show = (element, time, duration = 0.3) =>
    track(element, [[time, { opacity: 0 }], [time + duration, { opacity: 1 }]]);
  const hide = (element, time, duration = 0.3) =>
    track(element, [[time, { opacity: 1 }], [time + duration, { opacity: 0 }]]);
  const showThenHide = (element, from, to) =>
    track(element, [[from, { opacity: 0 }], [from + 0.3, { opacity: 1 }], [to, { opacity: 1 }], [to + 0.3, { opacity: 0 }]]);

  stage.style.setProperty("--sheet", `${sheet}px`);
  stage.classList.toggle("hero-stage--names-only", namesOnly);

  // The website lies down on top of the stack, then stands up again, live.
  track(site, [
    [0, place(0, 12, 1)],
    [1.2, place(x, level(0))],
    [CLOSE, place(x, level(0))],
    [CLOSE + 0.8, place(x, level(3) - 10)],
    [CLOSE + 1, place(x, level(3) - 10)],
    [CLOSE + 2.1, place(0, 12, 1)],
  ]);
  const turned = { transform: `rotate(-45deg) scale(${siteScale})` };
  const upright = { transform: "rotate(0deg) scale(1)" };
  track(stage.querySelector(".hero-site__turn"), [[0, upright], [1.2, turned], [CLOSE + 1, turned], [CLOSE + 2.1, upright]]);
  track(stage.querySelector(".hero-site__page--live"), [
    [CLOSE + 0.5, { clipPath: "inset(100% 0 0 0)" }],
    [CLOSE + 1.1, { clipPath: "inset(0% 0 0 0)" }],
  ]);

  // The crooked parts of the draft straighten once the code layer is in.
  all(".hero-site__page:first-child :is(b, .hero-site__boxes i)").forEach((part, i) => {
    const tilt = [3, -6, 5, -4][i];
    const drop = [-4, 12, 4, 16][i];
    track(part, [
      [1.6 + i * 0.05, { transform: `translateY(${drop}px) rotate(${tilt}deg)` }],
      [2.1 + i * 0.05, { transform: "translateY(0px) rotate(0deg)" }],
    ]);
  });

  const labels = all(".hero-labels li");
  labels.forEach((label, i) => {
    label.style.transform = `translate(${labelX}px, calc(-50% + ${level(i) - 6}px))`;
  });
  showThenHide(labels[0], 1.1, CLOSE);

  // The layers arrive one by one, then fold together under the website.
  all(".hero-layer").forEach((layer, i) => {
    const start = 1.3 + i * 0.62;
    const fold = CLOSE + i * 0.03;
    track(layer, [
      [start, place(x, level(i + 1) + 130), POP],
      [start + 0.7, place(x, level(i + 1))],
      [fold, place(x, level(i + 1))],
      [fold + 0.8, place(x, level(3))],
    ]);
    track(layer, [
      [start, { opacity: 0 }],
      [start + 0.3, { opacity: 1 }],
      [CLOSE + 0.95, { opacity: 1 }],
      [CLOSE + 1.2, { opacity: 0 }],
    ]);
    showThenHide(labels[i + 1], start + 0.35, CLOSE);
  });

  const [first, second, third] = all(".hero-stage__captions p");
  hide(first, 0.4);
  showThenHide(second, 0.7, CLOSE);
  show(third, CLOSE + 1.6);
  hide(stage.querySelector(".hero-stage__hint"), 0);

  all(".hero-card").forEach((card, i) => {
    const start = CLOSE + 1.8 + i * 0.2;
    track(card, [
      [start, { opacity: 0, transform: "translateY(36px) scale(0.9)" }, POP],
      [start + 0.45, { opacity: 1, transform: "translateY(0px) scale(1)" }],
    ]);
  });

  return {
    // `progress` runs from 0 to 1.
    seek: (progress) => animations.forEach((animation) => (animation.currentTime = progress * LENGTH)),
    remove: () => animations.forEach((animation) => animation.cancel()),
  };
}
