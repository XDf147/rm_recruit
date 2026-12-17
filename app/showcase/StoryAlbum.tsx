"use client";

import Image from "next/image";
import { memo, useLayoutEffect, useRef, useState } from "react";
import { albumLayout, portraits } from "./albumLayout";
import { albumEnd, albumFadeStart, albumFrame, albumStart, albumWide, nightPhoto } from "./story";
import styles from "./StoryAlbum.module.css";

const cellW = 480, cellH = 300;
const layouts = [albumLayout(false), albumLayout(true)];
const smooth = (value: number) => {
  const p = Math.min(1, Math.max(0, value));
  return p * p * (3 - 2 * p);
};

const Prints = memo(function Prints({ portrait }: { portrait: boolean }) {
  const { tiles, cols, rows } = layouts[+portrait];
  // 用已经载入的缩略图延伸一圈虚焦背景，取景时只露出边缘，不再请求原图。
  const fringe = [];
  for (let row = -1; row <= rows; row++) {
    for (let col = -1; col <= cols; col++) {
      if (row >= 0 && row < rows && col >= 0 && col < cols) continue;
      const { src } = tiles[(fringe.length * 17 + 23) % tiles.length];
      fringe.push(<div key={row + ":" + col} className={styles.snap} style={{
        left: (col + .5 - cols / 2) * cellW,
        top: (row + .5 - rows / 2) * cellH,
        backgroundImage: `url("${src}")`,
      }} />);
    }
  }
  return <>
    <div className={styles.neighbors}>
      {portraits.map(({ x, y, label, src, original }) =>
        <div key={src} className={styles.print} data-caption={!!label} style={{ left: x * cellW, top: y * cellH }}>
          <div className={styles.photo}>
            <Image src={src} data-original={original} alt="" fill unoptimized loading="eager" fetchPriority="high" />
          </div>
          {label && <span>{label}</span>}
        </div>
      )}
      {tiles.map(({ x, y, src, original }) =>
        <div key={src} className={styles.snap} style={{ left: x * cellW, top: y * cellH }}>
          <Image src={src} data-original={original} alt="" fill unoptimized loading="eager" fetchPriority="low" />
        </div>
      )}
      <div className={styles.fringe} aria-hidden="true">{fringe}</div>
    </div>
    <div className={styles.center}>
      <Image src={nightPhoto} alt="" fill unoptimized loading="eager" />
    </div>
  </>;
});

// 镜头掠过历届合影和散场的背影，停在夜景前，再沿视线后退。
function camera(width: number, height: number, t: number, reduce: boolean) {
  const portrait = width < height;
  const { cols, rows } = layouts[+portrait];
  const close = Math.min(width / 940, height / 530);
  const group = Math.min(width * .88 / 960, height * .67 / 600);
  // 虚焦背景向四周各延伸一格。最远处最多露出其中七成，纵向还需预留镜头上移的余量。
  const liftRatio = portrait ? .052 : .044;
  const wide = Math.max(width / (cellW * (cols + 1.4)), height * (1 + 2 * liftRatio) / (cellH * (rows + 1.4)));
  const lens = Math.max(width, height) * 1.28;
  // 时间、墙上的横纵坐标、投影比例、偏航、俯仰、横滚。
  const stops = [
    [0, -2.26, -1.83, group * .59, -19, 8, -4],
    [1.35, -2, -2, group, -9, 4, -1.6],
    [1.95, -1.95, -2, group * 1.03, -6, 3, -1],
    [3.15, -.06, -2, group, 3, 1, .8],
    [3.75, .06, -2, group * 1.04, 5, 0, 1],
    [4.95, 1.96, -2, group * 1.04, 9, -1, 1.4],
    [5.55, 2, -1.95, group, 10, -3, .8],
    [6.8, 2, -.04, group, 8, -5, -.8],
    [7.42, 1.96, 0, group * 1.025, 6, -2, -.5],
    [8.67, 2, 1.97, group, 5, -5, -.8],
    [9.38, 1.97, 2, group * 1.03, 3, -3, -.3],
    [10.58, .04, 2, group * 1.03, -2, -2, .6],
    [11.31, -.04, 2, group, -4, -1, 1],
    [12.48, -1.96, 2, group, -8, -2, 1],
    [13.13, -2, 1.96, group * 1.04, -7, -3, .5],
    [14.23, -2, .03, group * 1.03, -5, 1, -.4],
    [14.95, -1.96, 0, group, -3, 0, -.5],
    [16.1, 0, 0, close * .95, 0, 0, 0],
    [19.9, 0, 0, close, 0, 0, 0],
    [22.2, 0, 0, close * .92, -2, 1.2, -.7],
    [26.9, 0, 0, wide * 1.075, 1.6, -.4, .35],
    [(albumWide - albumStart) / 1000, 0, 0, wide, 0, 0, 0],
  ];
  let i = 1;
  while (i < stops.length - 1 && t > stops[i][0]) i++;
  const a = stops[i - 1], b = stops[i];
  const p = smooth((t - a[0]) / (b[0] - a[0]));
  let [, x, y, scale, yaw, pitch, roll] = a.map((n, j) => n + (b[j] - n) * p);
  // 让拉远时单位时间里的相对缩放量平滑变化。
  scale = a[3] * Math.pow(b[3] / a[3], p);
  if (reduce) {
    const frame = t < 16 ? portraits[Math.floor(t / 2)] : undefined;
    x = frame?.x ?? 0;
    y = frame?.y ?? 0;
    scale = frame ? group : t < 22.5 ? close : wide;
    yaw = pitch = roll = 0;
  }
  const opacity = reduce ? +(t < 16 || t >= 22.5) : 1 - smooth((t - 14.95) / 1.15) + smooth((t - 20.7) / 2.45);
  const lift = liftRatio * height * opacity;
  return {
    transform: `translateY(${-lift}px) perspective(${lens}px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) scale3d(${scale},${scale},${scale}) translate3d(${-x * cellW}px,${-y * cellH}px,0)`,
    opacity,
  };
}

async function preparePhoto(image: HTMLImageElement) {
  try {
    await image.decode();
  } catch {
    // 缩略图加载失败时仅对这张照片回退，避免一次性解码几十张原图。
    if (!image.isConnected || image.naturalWidth || !image.dataset.original) return;
    image.src = image.dataset.original;
    await image.decode();
  }
}

export function StoryAlbum({ time, paused, ready, onReady }: {
  time: number; paused: boolean; ready: boolean; onReady: (ready: boolean) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const sync = useRef<(ms: number, paused: boolean) => void>(null);
  const [portrait, setPortrait] = useState(() => window.innerWidth < window.innerHeight);

  useLayoutEffect(() => {
    let active = true;
    const finish = () => {
      if (active) onReady(true);
      active = false;
    };
    // 正常播放提前准备。直接跳转时等图片可绘制再开始运镜，单个慢请求不能一直阻塞。
    const deadline = window.setTimeout(finish, 8_000);
    void Promise.allSettled(Array.from(stage.current!.querySelectorAll("img"), preparePhoto)).then(finish);
    return () => {
      active = false;
      window.clearTimeout(deadline);
      onReady(false);
    };
  }, [onReady, portrait]);

  useLayoutEffect(() => {
    const scene = stage.current!;
    const wall = scene.firstElementChild as HTMLElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = scene.clientWidth, height = scene.clientHeight;
    let frame = 0, offset = 0, start = 0, stopped = true;
    const animate = () => {
      const ms = offset + (stopped ? 0 : performance.now() - start);
      const { cameraMs, opacity } = albumFrame(ms);
      const pose = camera(width, height, cameraMs / 1000, reduced.matches);
      wall.style.transform = pose.transform;
      scene.style.setProperty("--light", String(pose.opacity));
      scene.style.setProperty("--album-opacity", String(opacity));
      const moving = !reduced.matches && ms >= albumStart && ms < albumWide;
      const fading = ms >= albumFadeStart && ms < albumEnd;
      if (!stopped && (moving || fading)) frame = requestAnimationFrame(animate);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      animate();
    };
    sync.current = (ms, pause) => {
      offset = ms;
      start = performance.now();
      stopped = pause;
      update();
    };
    const observer = new ResizeObserver(([{ contentRect }]) => {
      width = contentRect.width;
      height = contentRect.height;
      setPortrait(width < height);
      update();
    });
    observer.observe(scene);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", update);
      observer.disconnect();
      sync.current = null;
    };
  }, []);
  useLayoutEffect(() => { sync.current?.(time, paused); }, [time, paused]);

  const visible = time >= albumStart && time < albumEnd;
  return <div ref={stage} className={styles.scene} data-visible={visible && ready} data-pullback={time >= albumStart + 20_000}
    aria-hidden={!visible} role="img"
    aria-label="镜头走过四届赛场、队内合影和散场时的背影，停在队员和机器人一起亮灯的夜晚，再拉远到整面战队照片墙。">
    <div className={styles.wall}><Prints portrait={portrait} /></div>
  </div>;
}
