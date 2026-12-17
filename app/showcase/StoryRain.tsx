"use client";

import { useEffect, useRef } from "react";

type Variant = "wish" | "finale";

function smooth(x: number) {
  const v = Math.max(0, Math.min(1, x));
  return v * v * (3 - 2 * v);
}

// 把金箔的弯折和近景虚焦预先画好，逐帧只改变投影、位置和反光强度。
function foil(near: boolean) {
  const sprite = document.createElement("canvas");
  sprite.width = 48;
  sprite.height = 88;
  const ctx = sprite.getContext("2d")!;
  const gold = ctx.createLinearGradient(10, 10, 36, 75);
  gold.addColorStop(0, "#fff0c6");
  gold.addColorStop(.29, "#d3a565");
  gold.addColorStop(.54, "#ffe3a4");
  gold.addColorStop(.64, "#fff4d5");
  gold.addColorStop(1, "#bb844d");
  if (near) ctx.filter = "blur(4px)";
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(12, 12);
  ctx.quadraticCurveTo(22, 45, 13, 76);
  ctx.lineTo(32, 73);
  ctx.quadraticCurveTo(41, 39, 31, 14);
  ctx.closePath();
  ctx.fill();
  return sprite;
}

function createRain(variant: Variant) {
  const finale = variant === "finale";
  const duration = finale ? 6.5 : 8;
  let seed = finale ? 2026 : 2025;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sharp = foil(false), soft = foil(true);
  const pieces = Array.from({ length: finale ? 86 : 50 }, (_, i) => {
    const near = i % 17 === 3;
    const arc = finale && i % 3 === 0;
    const size = near ? 2.1 + random() : .42 + random() ** 2;
    const start = random() * (finale ? 4.1 : 5.6) - .6;
    return {
      near, size, side: i % 2 ? 1 : -1,
      start,
      origin: arc ? -.04 : random() * (finale ? .33 : .5),
      height: arc ? .14 + random() * .16 : -.035,
      launch: arc ? -.25 - random() * .45 : .07 + random() * .13,
      drift: arc ? .21 + random() * .56 : (random() - .5) * .18,
      speed: finale
        ? .11 + random() * .082 + size * .019
        : Math.min(.19, (.54 + random() * .31 + size * .03) / (duration - start)),
      phase: random() * Math.PI * 2,
      spin: 2.1 + random() * 3.3,
      width: .18 + random() * .38,
    };
  });

  function draw(ctx: CanvasRenderingContext2D, t: number) {
    const { width, height } = ctx.canvas;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (t >= duration) return;
    const light = smooth((duration - t) / (finale ? 1 : 1.4))
      * (finale ? smooth(t / .8) : .18 + .82 * smooth((t - .8) / 1.9));
    const unit = Math.min(width * .023, height * .018);
    const count = Math.ceil(pieces.length * Math.min(1, .48 + .33 * width / height));
    for (let i = 0; i < count; i++) {
      const p = pieces[i];
      const age = t - p.start;
      if (age <= 0) continue;
      // 线性空气阻力下，初速度逐渐衰减至终端速度。横向摆动与翻转同相。
      const drag = (1 - Math.exp(-2.45 * age)) / 2.45;
      const roll = p.phase + age * p.spin;
      const sway = Math.sin(roll * .58);
      const y = p.height + age * p.speed + (p.launch - p.speed) * drag + .009 * sway;
      const x = .5 + p.side * (p.origin + p.drift * drag + .032 * sway - .5);
      if (x < -.05 || x > 1.05 || y < -.05 || y > 1.05) continue;
      const face = Math.cos(roll);
      const glint = Math.max(0, Math.cos(roll * 2 - .86)) ** 5;
      const angle = p.side * (.92 * sway + .48 * Math.sin(roll * .31));
      const length = p.size * unit * (.78 + .22 * Math.sin(roll * .72));
      const breadth = length * p.width * (.08 + .92 * Math.abs(face));
      const edge = smooth(Math.abs(x - .5) / .32);
      ctx.globalAlpha = light * smooth(age / .34) * (.29 + .71 * edge)
        * (.32 + .32 * Math.abs(face) + .34 * glint) * (p.near ? .46 : 1);
      ctx.setTransform(Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle), x * width, y * height);
      ctx.drawImage(p.near ? soft : sharp, -breadth, -length * .7, breadth * 2, length * 1.4);
    }
  }
  return { draw, duration };
}

export function StoryRain({ paused, variant }: { paused: boolean; variant: Variant }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const setPaused = useRef<(value: boolean) => void>(null);
  useEffect(() => {
    const target = canvas.current;
    const ctx = target?.getContext("2d");
    if (!target || !ctx) return;
    const { draw, duration } = createRain(variant);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = true, elapsed = 0, last = 0, frame = 0;
    const tick = (now: number) => {
      if (now - last >= 1000 / 30) {
        elapsed += (now - last) / 1000;
        last = now;
        draw(ctx, elapsed);
      }
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      draw(ctx, reduced.matches ? duration : elapsed);
      if (!stopped && !document.hidden && !reduced.matches && elapsed < duration) {
        frame = requestAnimationFrame(tick);
      }
    };
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      const ratio = Math.min(devicePixelRatio, 1.75, Math.sqrt(1800000 / (width * height)));
      target.width = Math.max(1, Math.round(width * ratio));
      target.height = Math.max(1, Math.round(height * ratio));
      sync();
    });
    observer.observe(target);
    setPaused.current = (value) => { stopped = value; sync(); };
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      setPaused.current = null;
    };
  }, [variant]);
  useEffect(() => { setPaused.current?.(paused); }, [paused, variant]);

  return <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
