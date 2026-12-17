"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { Icon } from "../components/Icon";
import { robots } from "./content";
import { MediaLightbox } from "./MediaLightbox";
import { seasons } from "./seasons";

const reference = robots.map((robot) => ({ src: robot.image, title: robot.name }));
const number = (n: number) => String(n).padStart(2, "0");

export function MediaGallery({ active, children }: { active: boolean; children: React.ReactNode }) {
  const [year, setYear] = useState(0);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const season = seasons[year];
  const photos = season?.photos ?? reference;
  const photo = photos[index];
  const count = photos.length;
  const label = season ? season.year + " · " + season.stop : "兵种图鉴";

  function choose(n: number) {
    setYear(n);
    setIndex(0);
  }
  function move(delta: number) {
    setIndex((n) => (n + delta + count) % count);
  }
  useEffect(() => {
    if (!active) return;
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (!expanded && document.querySelector("dialog[open]")) return;
      event.preventDefault();
      const delta = event.key === "ArrowLeft" ? -1 : 1;
      setIndex((n) => (n + delta + count) % count);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, expanded, count]);

  const swipe = {
    onTouchStart(e: TouchEvent) {
      swiped.current = false;
      touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd(e: TouchEvent) {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
        swiped.current = true;
        move(dx < 0 ? 1 : -1);
      }
      touch.current = null;
    },
  };

  return <div className="chronicle">
    <header><div className="field-label">TEAM HISTORY</div><h2>战队历程</h2></header>
    <div className="year-list" role="group" aria-label="选择年份">
      {seasons.map((entry, n) => <button type="button" key={entry.year} aria-pressed={year === n} onClick={() => choose(n)}>
        <strong>{entry.year}</strong><span>{entry.stop}</span><Icon name="arrow" />
      </button>)}
    </div>
    <div className="year-story" key={year} aria-live="polite">
      <small>{season ? season.date + " / RoboMaster 高校联盟赛" : "ROBOMASTER"}</small>
      <h3>{season?.title ?? "兵种图鉴"}</h3>
      <p>{season?.story ?? "步兵、英雄、工程和哨兵均为北极熊战队 2026 赛季实车。无人机和飞镖的图片根据战队实拍照片修复。"}</p>
    </div>
    <div className="archive-actions">
      {children}
      <button type="button" aria-pressed={!season} onClick={() => choose(seasons.length)}>兵种图鉴 <span>↗</span></button>
    </div>
    <div className="year-roll">
      <button className="year-frame" type="button" aria-label={"放大查看" + photo.title} {...swipe} onClick={(e) => {
        if (!swiped.current || !e.detail) setExpanded(true);
        swiped.current = false;
      }}>
        <Image key={photo.src} src={photo.src} alt={photo.title} data-cutout={!season} fill sizes="(orientation:portrait) 94vw, 61vw" />
        <Icon name="focus" />
      </button>
      <div className="year-caption">
        <strong aria-live="polite">{photo.title}</strong>
        <button type="button" aria-label="上一张照片" onClick={() => move(-1)}><Icon name="arrow" /></button>
        <span>{number(index + 1)} / {number(count)}</span>
        <button type="button" aria-label="下一张照片" onClick={() => move(1)}><Icon name="arrow" /></button>
      </div>
      <div className="year-thumbs">{photos.map((entry,n) =>
        <button key={entry.src} type="button" aria-label={entry.title} aria-pressed={index === n} onClick={() => setIndex(n)}>
          <Image src={entry.src} alt="" fill sizes="(orientation:portrait) 18vw, 12vw" />
        </button>
      )}</div>
    </div>
    {active && expanded && <MediaLightbox title={photo.title} onClose={() => setExpanded(false)}>
      <div className="full-photo" {...swipe}><Image src={photo.src} alt={photo.title} fill sizes="100vw" /></div>
      <button type="button" className="lightbox-prev" aria-label="上一张大图" onClick={() => move(-1)}>‹</button>
      <button type="button" className="lightbox-next" aria-label="下一张大图" onClick={() => move(1)}>›</button>
      <div className="full-caption"><strong>{photo.title}</strong><small>{label} {number(index + 1)} / {number(count)}</small></div>
    </MediaLightbox>}
  </div>;
}
