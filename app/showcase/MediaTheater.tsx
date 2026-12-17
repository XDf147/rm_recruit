"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "../components/Icon";
import { channels } from "./content";
import { MediaLightbox } from "./MediaLightbox";
import { tournaments } from "./rmul";

// 战队账号精选。封面随站点发布，点击播放后才加载 B 站播放器。
const picks = [
  { bvid: "BV1GqdfBtEfK", title: "机甲轰鸣，蓉城开战", category: "RMUL 2026 · 四川站", duration: "00:40", poster: "/images/films/sichuan.jpg" },
  { bvid: "BV1TU9WBjEab", title: "四川站 · 出发与预检录", category: "赛事速递", duration: "06:25", poster: "/images/films/departure.webp" },
  { bvid: "BV1yTS6BCEyk", title: "寻梦之旅 · 硬件集训篇", category: "新人集训", duration: "02:49", poster: "/images/films/hardware.webp" },
  { bvid: "BV1wzx16eEfj", title: "用 Odin1 测绘实验室", category: "技术实录", duration: "02:01", poster: "/images/films/mapping.webp" },
  { bvid: "BV1T51gBXEa5", title: "进击の北极熊", category: "培训花絮", duration: "04:35", poster: "/images/films/training.webp" },
  { bvid: "BV16E8A6QEQw", title: "英雄机器人学长不会梦到步兵机器人学妹", category: "战队日常", duration: "00:38", poster: "/images/films/robots.webp" },
];

const localFilms = [
  { title: "仿真场地漫游", category: "战队仿真", src: "/media/arena-flyover.mp4", poster: "/images/showcase/arena-flyover.webp", captions: "/media/flyover.zh.vtt" },
  { title: "机器人场地巡游", category: "战队仿真", src: "/media/arena-navigation.mp4", poster: "/images/showcase/arena-navigation.webp", captions: "/media/navigation.zh.vtt" },
];
type Match = (typeof tournaments)[number]["matches"][number];
type Film = Match | (typeof picks)[number] | (typeof localFilms)[number];

export function FilmPlayer({ film, onClose }: { film: Film; onClose: () => void }) {
  return <MediaLightbox title={film.title} onClose={onClose}>
    {"bvid" in film ? <div className="bili-player">
      <div className="bili-heading">
        <strong>{film.title}</strong>
        <a href={`https://www.bilibili.com/video/${film.bvid}/`} target="_blank" rel="noreferrer">在 B 站观看 ↗</a>
      </div>
      <iframe title={film.title} src={`https://player.bilibili.com/player.html?bvid=${film.bvid}&page=1&autoplay=1&danmaku=0`}
        allow="autoplay; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    </div> : <video className="full-film" src={film.src} poster={film.poster} controls autoPlay playsInline>
      <track kind="captions" src={film.captions} srcLang="zh" label="中文" />
    </video>}
  </MediaLightbox>;
}

export function ArenaFilm({ onClose }: { onClose: () => void }) {
  return <FilmPlayer film={tournaments[0].matches.at(-1)!} onClose={onClose} />;
}

function ChannelLink() {
  return <a className="film-channel" href={channels.bilibili} target="_blank" rel="noreferrer">
    <Icon name="video" />住在实验室的北极熊 ↗
  </a>;
}

function MatchReplays({ onPlay }: { onPlay: (match: Match) => void }) {
  const [season, setSeason] = useState(tournaments[0]);
  return <section className="rmul-replays" aria-label="RMUL 比赛回放">
    <div className="rmul-years" role="group" aria-label="选择回放赛季">
      {tournaments.map((entry) => <button key={entry.year} type="button"
        aria-pressed={entry.year === season.year} onClick={() => setSeason(entry)}>
        <b>{entry.year}</b><span>{entry.station}</span>
      </button>)}
    </div>
    <div className="film-library-grid" aria-live="polite">
      {season.matches.map((match) => <button type="button" key={match.bvid} onClick={() => onPlay(match)}>
        <span>
          <Image src={match.poster} alt="" fill sizes="(orientation:portrait) 90vw, 30vw" />
          <i aria-hidden="true">▶</i>
          <span className="match-duration">{match.duration}</span>
        </span>
        <small>RMUL {season.year} · {season.station} · 第 {match.game} 场</small>
        <strong>{match.title}</strong>
      </button>)}
    </div>
  </section>;
}

export function MediaTheater() {
  const [selected, setSelected] = useState<Film | null>(null);
  const [replays, setReplays] = useState(false);
  const [feature, ...others] = picks;
  return <>
    <div className="theater-content">
      <header className="theater-heading">
        <div className="field-label">TEAM CINEMA</div>
        <h2>放映室</h2>
        <button type="button" className="theater-switch" onClick={() => setReplays(!replays)}>
          {replays ? "‹ 战队精选" : "RMUL 比赛回放 ›"}
        </button>
      </header>
      {replays ? <MatchReplays onPlay={setSelected} /> : <div className="theater-program">
        <button type="button" className="theater-feature" onClick={() => setSelected(feature)} aria-label={"播放 " + feature.title}>
          <Image src={feature.poster} alt="" fill sizes="(orientation:portrait) 92vw, 56vw" quality={88} />
          <span className="feature-copy">
            <small>{feature.category}</small>
            <strong>{feature.title}</strong>
            <span className="feature-action">立即播放 <span>{feature.duration}</span></span>
          </span>
        </button>
        <div className="theater-list">
          {others.map((film) => <button key={film.bvid} type="button" onClick={() => setSelected(film)}>
            <span className="film-thumb">
              <Image src={film.poster} alt="" fill loading="eager" sizes="(orientation:portrait) 30vw, 12vw" />
              <span>{film.duration}</span>
            </span>
            <span className="film-title"><small>{film.category}</small><strong>{film.title}</strong></span>
          </button>)}
        </div>
      </div>}
      <ChannelLink />
    </div>
    {selected && <FilmPlayer film={selected} onClose={() => setSelected(null)} />}
  </>;
}

export function FilmLibrary() {
  const [selected, setSelected] = useState<Film | null>(null);
  return <main className="film-library"><div className="film-library-heading"><div><small>VIDEO ARCHIVE</small><h1>影像列表</h1></div>
    <ChannelLink /></div>
    <h2>RMUL 比赛回放</h2>
    <MatchReplays onPlay={setSelected} />
    <h2>战队精选</h2>
    <div className="film-library-grid">{[...picks, ...localFilms].map((film) => <button type="button" key={film.poster} onClick={() => setSelected(film)}>
      <span><Image src={film.poster} alt="" fill sizes="(orientation:portrait) 90vw, 30vw" /><i aria-hidden="true">▶</i></span>
      <small>{film.category}{"bvid" in film && " · " + film.duration}</small><strong>{film.title}</strong>
    </button>)}</div>
    <Link className="film-library-back" href="/#media">‹ 返回战队历程</Link>
    {selected && <FilmPlayer film={selected} onClose={() => setSelected(null)} />}
  </main>;
}
