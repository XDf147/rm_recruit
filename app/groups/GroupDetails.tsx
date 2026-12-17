"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GROUP_DETAILS } from "../../lib/groups";
import { Icon } from "../components/Icon";
import { Skill, tools } from "./Skill";
import "./profile.css";

type Group = (typeof GROUP_DETAILS)[number];

// 首屏 WebP 已在本地压缩。直连和图片优化服务互为备用，每张图只重试一次。
function ScenePhoto({ src, alt, ...props }: ImageProps & { src: string }) {
  const [retried, setRetried] = useState(false);
  const direct = props.loading === "eager" && src.endsWith(".webp");
  return <Image {...props} src={src} alt={alt} key={String(retried)}
    unoptimized={retried ? !direct : direct}
    onError={retried ? undefined : () => setRetried(true)} />;
}

export function GroupNav({ group, onChoose }: { group: Group; onChoose?: (index: number) => void }) {
  return <nav className="studio-nav" aria-label="切换组别">
    {GROUP_DETAILS.map((item, n) => {
      const selected = item.slug === group.slug;
      const label = <><small aria-hidden="true">0{n + 1}</small>{item.name}</>;
      return onChoose
        ? <button key={item.slug} type="button" aria-pressed={selected} onClick={() => onChoose(n)}>{label}</button>
        : <Link key={item.slug} href={`/groups/${item.slug}`} aria-current={selected ? "page" : undefined}>{label}</Link>;
    })}
    <Link href="/groups">全部组别<Icon name="group" /></Link>
  </nav>;
}

function useVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

function Lab({ group, active }: { group: Group; active: boolean }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const [loaded, setLoaded] = useState<number[]>([]);
  const [previous, setPrevious] = useState(0);
  const displayed = loaded.includes(selected) ? selected : previous;
  const labRef = useRef<HTMLElement>(null);
  const labVisible = useVisible(labRef);
  return <section ref={labRef} className="studio-lab" aria-labelledby="toolbox-title">
    <header>
      <small className="studio-tag">TOOLKIT</small>
      <h2 id="toolbox-title">工具与技能</h2>
    </header>
    <ul className="studio-tools">{group.skills.map((skill, i) =>
      <Skill key={skill} name={skill} open={expanded && selected === i} onToggle={() => {
        setExpanded(selected !== i || !expanded);
        setPrevious(displayed);
        setSelected(i);
      }} />
    )}</ul>
    <div className="studio-workshop" data-running={active && labVisible}>
      {group.skills.map((skill, i) => {
        const { src, alt, focus } = tools[skill].photo;
        return <div key={skill} data-current={displayed === i} aria-hidden={displayed !== i}>
          <ScenePhoto src={src} alt={alt} fill quality={88}
            sizes="(max-width: 760px) 100vw, (orientation: portrait) 100vw, 65vw"
            style={{ objectPosition: focus }} fetchPriority={selected === i ? "auto" : "low"}
            onLoad={() => setLoaded(list => list.includes(i) ? list : [...list, i])} />
        </div>;
      })}
    </div>
  </section>;
}

export function GroupDetails({ group, inline = false, active = true }: { group: Group; inline?: boolean; active?: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState<string[]>([]);
  const heroRef = useRef<HTMLElement>(null);
  const heroVisible = useVisible(heroRef);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const Heading = inline ? "h2" : "h1";
  const shot = group.media[index];
  const task = group.work[index];
  const next = (index + 1) % group.media.length;
  const stopped = paused ?? reduced;
  const running = active && !hidden && !stopped && heroVisible && !expanded && ready.includes(shot.src);
  const apply = "/apply?group=" + encodeURIComponent(group.name);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(motion.matches); setHidden(document.hidden); };
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(next), 8000);
    return () => window.clearTimeout(timer);
  }, [running, next]);

  function select(n: number) {
    setPaused(true);
    setIndex((n + group.media.length) % group.media.length);
  }
  const swipe = {
    onTouchStart(e: React.TouchEvent) {
      touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchEnd(e: React.TouchEvent) {
      const origin = touch.current;
      touch.current = null;
      if (!origin || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - origin.x;
      const dy = e.changedTouches[0].clientY - origin.y;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) select(index + (dx < 0 ? 1 : -1));
    },
  };
  const controls = <>
    <button type="button" aria-label="上一张组别照片" onClick={() => select(index - 1)}><Icon name="arrow" /></button>
    <button type="button" aria-label="下一张组别照片" onClick={() => select(next)}><Icon name="arrow" /></button>
  </>;

  return <article className="studio" aria-label={group.name}>
    <section className="studio-hero" ref={heroRef} data-running={running} aria-label="组内工作" {...swipe}>
      <div className="studio-photos">
        {group.media.map((photo, i) =>
          <div key={photo.src} data-current={index === i} aria-hidden={index !== i}>
            <ScenePhoto src={photo.src} alt={photo.alt} fill quality={88} sizes="(max-width:740px) 100vw, 74vw"
              fetchPriority={i === 0 ? "high" : "auto"}
              style={{ objectPosition: photo.focus }} loading={i === 0 ? "eager" : "lazy"}
              onLoad={() => setReady((prev) => prev.includes(photo.src) ? prev : [...prev, photo.src])} />
          </div>
        )}
      </div>
      <div className="studio-copy">
        <small className="studio-tag">{group.studio}</small>
        <Heading>{group.name}</Heading>
        <div className="studio-caption" aria-live={stopped ? "polite" : "off"}>
          <div key={index}><h3>{task.label}</h3><p>{task.text}</p></div>
        </div>
        <div className="studio-actions">
          <button type="button" onClick={() => document.getElementById("toolbox-title")?.closest("section")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" })}>工具与技能<Icon name="down" /></button>
        </div>
      </div>
      <button className="studio-enlarge" type="button" aria-label="放大查看现场照片" onClick={() => { dialog.current?.showModal(); setExpanded(true); }}><Icon name="focus" /></button>
      <div className="studio-timeline">
        <div className="studio-frames" role="group" aria-label="工作场景">
          {group.work.map((item, i) => <button key={item.label} type="button" aria-pressed={index === i} onClick={() => select(i)} onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const n = (i + (e.key === "ArrowLeft" ? -1 : 1) + group.work.length) % group.work.length;
            select(n);
            e.currentTarget.parentElement?.querySelectorAll("button")[n].focus({ preventScroll: true });
          }}>
            <span><ScenePhoto src={group.media[i].src} alt="" sizes="(max-width: 760px) 26vw, 112px" fill /></span>
            <b><small>0{i + 1}</small>{item.label}</b>
            {index === i && <i key={String(running)} />}
          </button>)}
        </div>
        <div className="studio-controls">
          <button className="studio-play" type="button" onClick={() => setPaused(!stopped)} aria-label={stopped ? "自动播放组图" : "暂停组图"}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={stopped ? "M6 4v16l14-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} /></svg>
          </button>
          {controls}
        </div>
      </div>
    </section>
    <Lab group={group} active={active && !hidden && !expanded} />
    <footer className="studio-foot">
      <Link href={apply}>投递{group.name}<Icon name="arrow" /></Link>
      {inline ? <a href="#media">战队历程<Icon name="down" /></a> : <Link href="/groups">全部组别<Icon name="group" /></Link>}
    </footer>
    <dialog className="studio-viewer" ref={dialog} aria-label={group.name + "现场照片"} onClose={() => setExpanded(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault(); select(e.key === "ArrowLeft" ? index - 1 : next);
        }
      }}>
      {expanded && <><div {...swipe}><ScenePhoto key={shot.src} src={shot.src} alt={shot.alt} fill sizes="100vw" quality={88} /></div>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="关闭大图"><Icon name="close" /></button>
        <footer>{controls}<span aria-live="polite">{task.label} 0{index + 1} / 0{group.media.length}</span></footer></>}
    </dialog>
  </article>;
}
