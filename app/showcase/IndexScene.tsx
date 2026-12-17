"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import { channels } from "./content";
import { IndexSlideshow } from "./IndexSlideshow";
import { ArenaFilm } from "./MediaTheater";
import { useShowcase } from "./ShowcaseDeck";
import { TeamStory } from "./TeamStory";

const storyKey = "polar-bear:story-seen";
let answered = false;

export function IndexScene() {
  const { current, interactive } = useShowcase();
  const [overlay, setOverlay] = useState<"welcome" | "story" | "arena" | null>(null);
  const active = interactive && current === "index";

  useEffect(() => {
    if (!active || overlay || answered) return;
    try { if (localStorage.getItem(storyKey)) return; } catch { /* 仅在本页记住选择。 */ }
    const frame = requestAnimationFrame(() => {
      if (!document.querySelector("dialog[open]")) setOverlay("welcome");
    });
    return () => cancelAnimationFrame(frame);
  }, [active, overlay]);

  function chooseStory(play: boolean) {
    answered = true;
    try { localStorage.setItem(storyKey, "1"); } catch { /* 禁用本地存储也可观看。 */ }
    setOverlay(play ? "story" : null);
  }

  return <>
    <IndexSlideshow active={active && !overlay} />
    <div className="index-grade" />
    <div className="index-signature">
      <div className="field-label">SMBU ROBOMASTER TEAM</div>
      <h1>POLAR <span>BEAR</span></h1>
      <p>深圳北理莫斯科大学<span>北极熊机器人战队</span></p>
      <div className="index-actions">
        <Link href="/apply">加入战队 <Icon name="arrow" /></Link>
        <button type="button" onClick={() => chooseStory(true)}><i aria-hidden="true" /> 战队故事</button>
        <button type="button" onClick={() => setOverlay("arena")}><Icon name="video" /> 赛场影像</button>
      </div>
    </div>
    <div className="index-base">
      <nav aria-label="战队快捷入口">
        <a href={channels.bilibili} target="_blank" rel="noreferrer" aria-label="战队哔哩哔哩"><Icon name="video" /></a>
        <a href={channels.github} target="_blank" rel="noreferrer" aria-label="开源项目"><Icon name="github" /></a>
        <a href={channels.email} aria-label="联系我们"><Icon name="mail" /></a>
        <Link href="/groups">组别介绍 ↗</Link>
      </nav>
      <a className="index-history" href="#media">
        <span className="index-prints">{["team","duel","waiting"].map((src) =>
          <Image key={src} src={"/images/field/" + src + ".webp"} width={90} height={60} alt="" />
        )}</span>
        <span><small>2023 — 2026</small>战队历程</span><Icon name="arrow" />
      </a>
    </div>
    {active && overlay === "arena" && <ArenaFilm onClose={() => setOverlay(null)} />}
    {active && (overlay === "welcome" || overlay === "story") &&
      <TeamStory welcome={overlay === "welcome"} onChoose={chooseStory} />}
  </>;
}
