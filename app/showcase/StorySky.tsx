"use client";

import { useEffect, useRef } from "react";

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d", { alpha: false })!;
}

function createScene(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas;
  const scale = Math.max(1, Math.min(width / 690, height / 560));
  const sky = surface(width, height);
  // 固定种子，暂停、旋转屏幕和重播时星空不会重新洗牌。
  let seed = 2021;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const grid = Float32Array.from({ length: 256 * 256 }, () => random() - .5);
  function noise(x: number, y: number) {
    const i = Math.floor(x), j = Math.floor(y);
    const a = (j & 255) * 256, b = ((j + 1) & 255) * 256;
    const l = i & 255, r = (i + 1) & 255;
    const u = x - i, v = y - j;
    const tx = u * u * (3 - 2 * u), ty = v * v * (3 - 2 * v);
    return (grid[a + l] * (1 - tx) + grid[a + r] * tx) * (1 - ty)
      + (grid[b + l] * (1 - tx) + grid[b + r] * tx) * ty;
  }

  // 星云只算一次，星星则在高清画布上叠加。
  const ratio = Math.min(1, 660 / width, 460 / height);
  const mist = surface(Math.ceil(width * ratio), Math.ceil(height * ratio));
  const clouds = mist.createImageData(mist.canvas.width, mist.canvas.height);
  const band = (u: number, v: number) => u - .87 + .36 * v + .36 * v * v;
  for (let y = 0; y < clouds.height; y++) {
    const v = y / clouds.height;
    for (let x = 0; x < clouds.width; x++) {
      const u = x / clouds.width, dx = u - .5;
      const a = x / 74, b = y / 74;
      const dust = noise(a, b) + .55 * noise(a * 2, b * 2) + .3 * noise(a * 5, b * 5)
        + .17 * noise(a * 13, b * 13) + .12 * noise(a * 31, b * 31);
      const offset = band(u, v) + dust * .09;
      const cloud = (1 + dust) ** 3 * Math.exp(-52 * offset * offset);
      const shade = 1 - .86 * Math.exp(-18 * dx * dx - 12 * (v - .54) ** 2);
      const i = (y * clouds.width + x) * 4;
      const silver = shade * Math.min(20, 1.6 + 1.5 * dust + 5.8 * cloud);
      clouds.data[i] = clouds.data[i + 1] = clouds.data[i + 2] = silver;
      clouds.data[i + 3] = 255;
    }
  }
  mist.putImageData(clouds, 0, 0);
  sky.drawImage(mist.canvas, 0, 0, width, height);

  const stars: { x: number; y: number; radius: number; speed: number }[] = [];
  const starlight = "#faf9f6";
  sky.fillStyle = starlight;
  const count = 4900;
  for (let i = 0; i < count; i++) {
    const v = random();
    const u = i % 2 ? random() : (random() + random() - 1) * .23 - band(0, v);
    const x = u * width, y = v * height;
    const light = random() ** 5;
    const radius = (.32 + .42 * light + .38 * light ** 12) * scale;
    const visibility = 1 - .9 * Math.exp(-10 * (u - .5) ** 2 - 17 * (v - .5) ** 2);
    sky.globalAlpha = (.22 + light * .6) * visibility;
    sky.beginPath();
    sky.arc(x, y, radius, 0, Math.PI * 2);
    sky.fill();
    if (light > .92 && visibility > .74) {
      const halo = sky.createRadialGradient(x, y, 0, x, y, radius * 9);
      halo.addColorStop(0, "#ffffff70");
      halo.addColorStop(.3, "#f3f3f318");
      halo.addColorStop(1, "#ffffff00");
      sky.fillStyle = halo;
      sky.fillRect(x - radius * 9, y - radius * 9, radius * 18, radius * 18);
      sky.fillStyle = starlight;
      stars.push({ x, y, radius, speed: 1.1 + random() * 1.9 });
    }
  }

  return (t: number) => {
    ctx.drawImage(sky.canvas, 0, 0);
    ctx.fillStyle = "#fff";
    for (const { x, y, radius, speed } of stars) {
      ctx.globalAlpha = .46 + .45 * Math.sin(t * speed + x);
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    const phase = t % 6.8 - 1.2;
    if (phase > 0 && phase < 1) {
      const x = width * ((t % 13.6 < 6.8 ? .92 : .36) - phase * .28);
      const y = height * (.09 + phase * .3);
      const trail = ctx.createLinearGradient(x, y, x + width * .13, y - height * .14);
      trail.addColorStop(0, "#f9f8f5");
      trail.addColorStop(1, "#ffffff00");
      ctx.globalAlpha = Math.sin(phase * Math.PI) * .74;
      ctx.lineWidth = scale;
      ctx.strokeStyle = trail;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + width * .13, y - height * .14);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

export function StorySky({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const setPaused = useRef<(value: boolean) => void>(null);
  useEffect(() => {
    const target = canvas.current;
    const ctx = target?.getContext("2d", { alpha: false });
    if (!target || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let render: ReturnType<typeof createScene> | undefined;
    let stopped = true, elapsed = 0, last = 0, frame = 0;
    function tick(now: number) {
      if (now - last >= 1000 / 25) {
        elapsed += (now - last) / 1000;
        last = now;
        render?.(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (render && !stopped && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      if (width < 4 || height < 4) {
        render = undefined;
      } else {
        const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2100000 / (width * height)));
        target.width = Math.max(4, Math.round(width * ratio));
        target.height = Math.max(4, Math.round(height * ratio));
        render = createScene(ctx);
        render(elapsed);
      }
      sync();
    });
    observer.observe(target);
    setPaused.current = (value) => { stopped = value; sync(); };
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      setPaused.current = null;
    };
  }, []);
  useEffect(() => { setPaused.current?.(paused); }, [paused]);

  return <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
