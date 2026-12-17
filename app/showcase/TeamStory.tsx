"use client";

import Image from "next/image";
import { memo, useEffect, useEffectEvent, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { albumEnd, albumFadeStart, albumStart, albumWide, chapters, nightPhoto, story, storyDuration, storyTitle } from "./story";
import { StoryAlbum } from "./StoryAlbum";
import { StoryBlueprint } from "./StoryBlueprint";
import { Constellation, VisionFrame } from "./StoryMotion";
import { StoryRain } from "./StoryRain";
import { StorySky } from "./StorySky";
import { StorySound } from "./StorySound";
import styles from "./story.module.css";

type Choose = (play: boolean) => void;

export function TeamStory({ welcome, onChoose }: { welcome: boolean; onChoose: Choose }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected && !trigger.closest("[inert]")) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("[tabindex='-1']")?.focus({ preventScroll: true });
  }, [welcome]);

  return <dialog ref={ref} className={styles.dialog} data-welcome={welcome}
    aria-label={welcome ? "你是第一次了解北极熊战队吗？" : "北极熊战队故事 · " + storyTitle}
    onCancel={(e) => { e.preventDefault(); onChoose(false); }}>
    {welcome ? <div className={styles.invite}>
      <div className={styles.cover}>
        <Image src={nightPhoto} alt="" fill unoptimized loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.question}>
        <div className="field-label">POLAR BEAR <span>／</span> SINCE 2021</div>
        <h2 tabIndex={-1}>你是第一次了解<br /><em>北极熊</em>战队吗？</h2>
        <p>《{storyTitle}》<span>战队短片 · {clock(storyDuration)}</span></p>
      </div>
      <div className={styles.choices}>
        <button className={styles.primary} type="button" onClick={() => onChoose(true)}>
          <i className={styles.play} />是，看看战队故事
        </button>
        <button type="button" onClick={() => onChoose(false)}>直接进入首页 <Icon name="arrow" /></button>
      </div>
      <button type="button" className={styles.close} onClick={() => onChoose(false)} aria-label="关闭"><Icon name="close" /></button>
    </div> : <StoryPlayer onClose={() => onChoose(false)} />}
  </dialog>;
}

function clock(ms: number) {
  return new Date(ms).toISOString().slice(14, 19);
}

const StoryFrame = memo(function StoryFrame({ index, paused, echo }: { index: number; paused: boolean; echo: boolean }) {
  const shot = story[index];
  const layout = shot.layout ?? "field";
  const opening = layout === "opening";
  const sky = opening || layout === "origin" || layout === "blueprint" || layout === "relay";
  return <>
    {sky && <div className={styles.sky}><StorySky paused={paused} /></div>}
    {/* 序章第二句再显出夜间合影，片尾则由镜头直接推进相册墙中的原照。 */}
    {opening &&
      <div className={styles.panorama} data-current={echo} aria-hidden={!echo}>
        <Image src={nightPhoto} alt="学长拍下的夜间合影，队员背对镜头，举起手机灯，身边是亮着红蓝灯的机器人" fill unoptimized loading="eager" fetchPriority="high" />
      </div>}
    {story.map(({ photo, focus, effect }, i) => photo && photo !== nightPhoto && Math.abs(index - i) <= 1 &&
      <div key={photo} className={styles.photo} data-current={i === index} data-reverse={i % 2 === 0} aria-hidden="true">
        {effect === "vision" ? <VisionFrame src={photo} /> :
          <Image src={photo} unoptimized fill loading="eager" alt="" style={{ objectPosition: focus }} />}
      </div>
    )}
    <div className={styles.shade} data-scene={layout} />
    {(shot.effect === "wish" || shot.effect === "finale") && <StoryRain paused={paused} variant={shot.effect} />}
    {layout === "blueprint" && <div className={styles.drawing}><StoryBlueprint /></div>}
    {layout === "relay" && <div className={styles.bear}><Constellation relay /></div>}
    <div className={styles.text} aria-live="polite" aria-atomic="true" data-layout={layout}>
      <div key={index}>
        {layout === "origin" && <Image className={styles.crest} src="/images/brand/polarbear.png" alt="北极熊战队队徽" width={150} height={170} loading="eager" />}
        {shot.effect === "five" && <div className={styles.five}><Constellation /></div>}
        {shot.place && <div className={styles.dateline}>{shot.place}</div>}
        {shot.title && <h2>{shot.title}</h2>}
        {layout === "score" && <div className={styles.points} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ animationDelay: i * .18 + "s" }} />)}
        </div>}
        {shot.line && <p>{shot.line}{shot.echo && <span className={styles.echo} data-visible={echo} aria-hidden={!echo}>{shot.echo.line}</span>}</p>}
      </div>
    </div>
  </>;
});

function StoryPlayer({ onClose }: { onClose: () => void }) {
  const player = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [albumReady, setAlbumReady] = useState(false);
  const [seek, setSeek] = useState(0);
  const ended = time >= storyDuration;
  const waiting = !albumReady && time >= albumStart && time < albumEnd;
  const stopped = paused || ended || waiting;
  const index = story.findLastIndex((shot) => shot.at <= time);
  const last = index === story.length - 1;
  const shot = story[index];
  const echo = !!shot.echo && time >= shot.at + shot.echo.after;
  const words = echo && shot.echo ? shot.echo.line : shot.narration ?? shot.line;

  useEffect(() => {
    function leave() { if (document.hidden) setPaused(true); }
    document.addEventListener("visibilitychange", leave);
    return () => document.removeEventListener("visibilitychange", leave);
  }, []);

  useEffect(() => {
    if (stopped) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - previous;
      previous = now;
      setTime((t) => Math.min(t + delta, storyDuration));
    }, 100);
    return () => window.clearInterval(timer);
  }, [stopped]);

  function jump(n: number) {
    setTime(story[n].at);
    setSeek((v) => v + 1);
    if (ended) setPaused(false);
  }
  function toggle() {
    if (ended) jump(0);
    else setPaused(!paused);
  }
  const key = useEffectEvent((e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") jump(Math.max(0, index - 1));
    else if (e.key === "ArrowRight") jump(Math.min(story.length - 1, index + 1));
    else if (e.key === " " && e.target === player.current) toggle();
    else return;
    e.preventDefault();
  });
  useEffect(() => {
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  return <div ref={player} className={styles.player} data-paused={stopped} data-album={shot.layout === "album"}
    tabIndex={-1} role="group" aria-label="战队故事播放器">
    {/* 停留时在整面照片墙后预绘星空，只让上层照片淡出，避免两层同时变暗。 */}
    {time >= albumWide && <StorySky paused={stopped || time < albumFadeStart} />}
    {time >= albumStart - 12_500 && time < albumEnd &&
      <StoryAlbum time={time} paused={stopped} ready={albumReady} onReady={setAlbumReady} />}
    <StoryFrame key={seek} index={index} paused={stopped} echo={echo} />
    {waiting && <div className={styles.loading} role="status">正在载入合影…</div>}
    <div className={styles.head}>
      <div className="field-label">POLAR BEAR <span>战队故事</span></div>
      <button type="button" onClick={onClose}>{last ? "关闭" : "跳过"} <Icon name="close" /></button>
    </div>
    {last && <div className={styles.outro}>
      <button type="button" className={styles.primary} onClick={onClose}>进入首页 <Icon name="arrow" /></button>
      <button type="button" onClick={() => { jump(0); setPaused(false); player.current?.focus(); }}>再看一次</button>
    </div>}
    <div className={styles.controls}>
      <div className={styles.timeline} role="group" aria-label="故事章节">
        {chapters.map(({ chapter, at, index: n }, i) => {
          const length = (chapters[i + 1]?.at ?? storyDuration) - at;
          const progress = Math.min(1, Math.max(0, (time - at) / length));
          return <button type="button" key={chapter} aria-current={chapter === story[index].chapter ? "step" : undefined}
            onClick={() => jump(n)}>
            <span>{chapter}</span><i><b style={{ transform: "scaleX(" + progress + ")" }} /></i>
          </button>;
        })}
      </div>
      <div className={styles.transport}>
        <button type="button" aria-label="上一幕" disabled={index === 0} onClick={() => jump(index - 1)}><i className={styles.back} /></button>
        <button type="button" aria-label={ended ? "从头播放" : paused ? "继续播放" : "暂停播放"} onClick={toggle}>
          <i className={stopped ? styles.play : styles.pause} />
        </button>
        <button type="button" aria-label="下一幕" disabled={last} onClick={() => jump(index + 1)}><i className={styles.next} /></button>
        <span className={styles.time}>{clock(time)} <span>/ {clock(storyDuration)}</span></span>
        <StorySound words={words} time={time} seek={seek} paused={stopped} restartShot={() => jump(index)} />
      </div>
    </div>
  </div>;
}
