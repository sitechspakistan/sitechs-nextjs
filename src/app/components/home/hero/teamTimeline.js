import { gsap } from "gsap";

// The hero scene as one looping timeline, in seconds. hero.css decides where
// everything stands; this file only moves it. Blinking and other small idle
// movements are plain CSS.
export const FINISHED = 17.2; // the moment the website is done and everyone is there

gsap.config({ force3D: false }); // keeps the drawings sharp

// How each robot moves. x and y are always positions on the stage, in pixels,
// for the point between the robot's feet.
function createRobot(element, tl, floor) {
  const find = (part) => element.querySelector(`.hero-robot__${part}`);
  const figure = element.querySelector(".hero-robot");
  const label = element.querySelector("span");
  const legs = [...element.querySelectorAll(".hero-robot__leg")];
  const [body, leftArm, rightArm] = ["body", "left", "right"].map(find);
  const home = { x: element.offsetLeft, y: element.offsetTop };
  const offset = ({ x, y }) => ({ x: x - home.x, y: y - home.y });
  let standsAt = floor;

  gsap.set(body, { svgOrigin: "70 168" });
  gsap.set(leftArm, { svgOrigin: "46 94" });
  gsap.set(rightArm, { svgOrigin: "94 94" });
  legs.forEach((leg, i) => gsap.set(leg, { svgOrigin: i ? "82 124" : "58 124" }));

  const swing = (arm, moves) =>
    moves.forEach(([time, rotation, duration, ease = "power2.inOut"]) => tl.to(arm, { rotation, duration, ease }, time));

  return {
    home,
    find,
    // Puts the robot somewhere without moving it there: before the start, or at `time`.
    place(spot, time) {
      standsAt = spot.y;
      if (time === undefined) gsap.set(figure, { ...offset(spot), visibility: "visible" });
      else tl.set(figure, offset(spot), time);
    },
    move: (spot, time, vars) => tl.to(figure, { ...offset(spot), ...vars }, time),
    walk(x, time, duration) {
      const steps = Math.max(2, Math.round(duration / 0.15));
      const step = duration / steps;
      tl.to(figure, { x: x - home.x, duration, ease: "none" }, time);
      legs.forEach((leg, i) => {
        const angle = i ? 24 : -24;
        tl.fromTo(
          leg,
          { rotation: angle },
          { rotation: -angle, duration: step, repeat: steps - 1, yoyo: true, ease: "sine.inOut", immediateRender: false },
          time
        ).to(leg, { rotation: 0, duration: 0.1 }, time + duration);
      });
      tl.to(body, { y: -5, duration: step / 2, repeat: steps * 2 - 1, yoyo: true, ease: "sine.out" }, time);
    },
    hop(spot, time, duration, lift) {
      const { x, y } = offset(spot);
      const top = Math.min(standsAt, spot.y) - lift - home.y;
      standsAt = spot.y;
      tl.to(figure, { x, duration, ease: "none" }, time)
        .to(figure, { y: top, duration: duration / 2, ease: "power2.out" }, time)
        .to(figure, { y, duration: duration / 2, ease: "power2.in" }, time + duration / 2)
        .to(body, { scaleY: 0.86, scaleX: 1.08, duration: 0.07 }, time + duration)
        .to(body, { scaleY: 1, scaleX: 1, duration: 0.22, ease: "back.out(3)" }, time + duration + 0.07);
    },
    useTool: (moves) => swing(rightArm, moves),
    shakeTool: (time, rotation, duration) =>
      tl.to(rightArm, { rotation, duration, repeat: 3, yoyo: true }, time),
    introduce: (time) => tl.to(label, { opacity: 1, duration: 0.25 }, time),
    cheer(time, y, height) {
      [time, time + 0.65].forEach((t) => {
        tl.to(figure, { y: y - home.y - height, duration: 0.18, ease: "power2.out" }, t)
          .to(figure, { y: y - home.y, duration: 0.18, ease: "power2.in" }, t + 0.18);
      });
      swing(leftArm, [[time, 95, 0.2], [17.5, 0, 0.25]]);
    },
  };
}

function build(stage) {
  const all = (selector) => [...stage.querySelectorAll(selector)];
  const one = (selector) => stage.querySelector(selector);
  const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.inOut" } });

  const site = one(".hero-site");
  const live = one(".hero-site__live");
  const pieces = all(".hero-piece");
  const captions = all(".hero-captions li");
  const labels = all(".hero-crew span");
  const [backup, search, mail, chat] = ["care", "search", "mail", "chat"].map((name) => one(`.hero-card--${name}`));

  // A point on the drawing of the website (600 x 408), as a position on the stage.
  const onSite = (x, y) => ({
    x: site.offsetLeft + (x / 600) * site.offsetWidth,
    y: site.offsetTop + (y / 408) * site.offsetHeight,
  });
  const crewElements = all(".hero-crew");
  const floor = Math.max(...crewElements.map((element) => element.offsetTop));
  const { clientWidth: size, clientHeight: tall } = one(".hero-robot");
  const [left, right, above] = [-size, stage.clientWidth + size, -20];

  const robots = crewElements.map((element) => createRobot(element, tl, floor));
  const [developer, engineer, postie, seo, maintenance, ai] = robots;
  robots.forEach((robot) => robot.place({ x: left, y: floor }));

  const say = (index, time) =>
    tl.to(captions[index - 1], { opacity: 0, duration: 0.2 }, time).to(captions[index], { opacity: 1, duration: 0.25 }, time + 0.18);
  const pop = (card, time, from) =>
    tl.fromTo(
      card,
      { opacity: 0, scale: 0.4, x: 0, ...from },
      { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.5, ease: "back.out(1.7)", immediateRender: false },
      time
    );

  // 1. The developer hammers every crooked piece into place.
  say(1, 0.9);
  developer.walk(onSite(112, 0).x, 0.8, 0.9);
  [
    { piece: 2, x: 112, y: 292 },
    { piece: 3, x: 300, y: 292 },
    { piece: 4, x: 488, y: 292 },
    { piece: 1, x: 456, y: 96 },
    { piece: 0, x: 120, y: 104 },
  ].forEach(({ piece, x, y }, i) => {
    const time = 1.75 + i * 0.62;
    developer.hop(onSite(x, y), time, 0.32, 26);
    developer.useTool([[time + 0.05, -30, 0.2], [time + 0.33, 62, 0.09, "power3.in"], [time + 0.44, 0, 0.18]]);
    tl.to(pieces[piece], { "--crooked": 0, duration: 0.45, ease: "elastic.out(1, 0.5)" }, time + 0.41);
  });
  developer.hop(developer.home, 4.95, 0.55, 20);
  developer.introduce(5.4);

  // 2. The server engineer plugs it in and the colour comes on.
  say(2, 5.3);
  engineer.place({ x: right, y: floor }, 5.2);
  engineer.walk(onSite(520, 0).x, 5.3, 0.8);
  engineer.hop(onSite(560, 392), 6.15, 0.36, 26);
  engineer.useTool([[6.3, -34, 0.18], [7, 0, 0.25]]);
  tl.to(live, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75 }, 6.55)
    .to(site, { scale: 1.025, duration: 0.14 }, 6.5)
    .to(site, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" }, 6.66);
  engineer.hop(engineer.home, 7.3, 0.5, 20);
  engineer.introduce(7.75);

  // 3. Email flies in and delivers.
  say(3, 7.7);
  postie.place({ x: left, y: onSite(0, 143).y }, 7.6);
  postie.move(onSite(90, 260), 7.75, { rotation: 8, duration: 0.95, ease: "power2.out" });
  postie.move(onSite(90, 260), 8.7, { rotation: 0, duration: 0.3 });
  postie.useTool([[8.65, -50, 0.2], [8.85, 30, 0.14], [9.05, 0, 0.25]]);
  tl.to(postie.find("letter"), { opacity: 0, duration: 0.05 }, 8.95).to(postie.find("letter"), { opacity: 1, duration: 0.2 }, 10);
  pop(mail, 8.93, { x: 40, y: -40 });
  postie.move(postie.home, 9.35, { duration: 0.8 });
  postie.introduce(10.05);

  // 4. SEO walks along the roof with a magnifier.
  say(4, 9.9);
  const roof = onSite(470, 2);
  seo.place({ x: roof.x, y: above }, 9.8);
  seo.move(roof, 9.95, { duration: 0.5, ease: "bounce.out" });
  seo.walk(onSite(345, 0).x, 10.5, 0.9);
  seo.shakeTool(10.45, 26, 0.3);
  pop(search, 11.3, { x: -60, y: 10 });
  seo.hop(seo.home, 11.75, 0.62, 30);
  seo.introduce(12.3);

  // 5. Maintenance tightens a bolt.
  say(5, 12.1);
  maintenance.place({ x: right, y: maintenance.home.y }, 12);
  maintenance.walk(maintenance.home.x, 12.1, 0.75);
  maintenance.introduce(12.85);
  maintenance.shakeTool(12.9, -38, 0.14);
  pop(backup, 13.1, { x: 60, y: 30 });

  // 6. AI floats down and starts answering.
  say(6, 13.7);
  const hover = { x: ai.home.x, y: ai.home.y - 6 };
  ai.place({ x: hover.x + size * 0.3, y: above }, 13.6);
  ai.move(hover, 13.7, { duration: 1, ease: "back.out(1.1)" });
  ai.shakeTool(14.55, -70, 0.16);
  ai.introduce(14.6);
  pop(chat, 14.6, { y: 40 });

  // 7. Done: everybody jumps.
  say(7, 15.6);
  robots.forEach((robot, i) => robot.cheer(15.7 + i * 0.07, robot === ai ? hover.y : robot.home.y, tall * 0.22));

  // Everybody leaves by the nearest side, the draft comes back, and round again.
  tl.to([backup, search, mail, chat], { opacity: 0, scale: 0.7, duration: 0.3, stagger: 0.05 }, 19).to(labels, { opacity: 0, duration: 0.25 }, 19);
  robots.forEach((robot) => robot.walk(robot.home.x > stage.clientWidth * 0.55 ? right : left, 19.1, 1.1));
  tl.to(live, { opacity: 0, duration: 0.5 }, 19.8)
    .to(captions[7], { opacity: 0, duration: 0.2 }, 20.1)
    .to(pieces, { "--crooked": 1, duration: 0.5, ease: "bounce.out", stagger: 0.05 }, 20.2)
    .to(captions[0], { opacity: 1, duration: 0.25 }, 20.3)
    .to({}, { duration: 0.1 }, 20.95);

  return tl;
}

export function buildScene(stage) {
  let timeline;
  const context = gsap.context(() => {
    timeline = build(stage);
  });
  return { timeline, remove: () => context.revert() };
}
