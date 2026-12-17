import Image from "next/image";
import { useRef, useState, type Ref } from "react";
import { Icon } from "../components/Icon";
import { honors, type Award } from "./honors";
import { tournaments } from "./rmul";
import { FilmPlayer } from "./MediaTheater";

function AwardList({ title, results }: { title: string; results: { announcement: number; awards: readonly Award[] } }) {
  return <section className="honor-list" aria-label={title}>
    <header>
      <h3>{title}</h3>
      <a href={`https://www.robomaster.com/zh-CN/resource/pages/announcement/${results.announcement}`}
        target="_blank" rel="noreferrer" aria-label={title + "官方获奖名单"}>官方名单 <span>↗</span></a>
    </header>
    <ul>{results.awards.map(([event, grade]) =>
      <li key={event} data-grade={grade}>
        <span>{event}</span>
        <strong>
          <svg viewBox="0 0 20 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 13 3 22l5-2 2 3 2-3 5 2-2-9" />
            <circle cx="10" cy="9" r="7" fill="#0d1215" />
            <path d="m10 5 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z" fill="currentColor" stroke="none"/>
          </svg>{grade}
        </strong>
      </li>
    )}</ul>
  </section>;
}

export function HonorsArchive({ back, onBack, open }: { back: Ref<HTMLButtonElement>; onBack: () => void; open: boolean }) {
  const [season, setSeason] = useState(honors[0]);
  const [playing, setPlaying] = useState(false);
  const reader = useRef<HTMLDivElement>(null);
  const [event, grade] = season[season.feature].awards[0];
  const robotTitle = season.year === 2023 ? "机器人实战奖" : "机器人竞技奖";
  const replay = tournaments.find(entry => entry.year === season.year)?.matches.at(-1);

  function choose(index: number) {
    setSeason(honors[index]);
    reader.current?.scrollTo({ top: 0, behavior: "instant" });
  }

  return <div className="honors">
    <header className="honor-nav">
      <button className="honor-back" type="button" ref={back} onClick={onBack} aria-label="返回更多内容"><Icon name="arrow" />返回</button>
      <h2>荣誉档案 <small>TEAM HONORS</small></h2>
      <div role="group" aria-label="选择荣誉赛季">
        {honors.map((entry, i) => <button type="button" key={entry.year} aria-pressed={season.year === entry.year}
          onClick={() => choose(i)} onKeyDown={e => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const next = (i + (e.key === "ArrowLeft" ? -1 : 1) + honors.length) % honors.length;
            choose(next);
            e.currentTarget.parentElement?.querySelectorAll("button")[next].focus({ preventScroll: true });
          }}><b>{entry.year}</b><span>{entry.station}</span></button>)}
      </div>
    </header>
    <div className="honor-reader" data-chapter-scroll={open ? "" : undefined} ref={reader}>
      <div key={season.year} className="honor-season">
        <div className="honor-hero">
          <Image fill sizes="(max-width: 800px) 100vw, 68vw" src={season.image} alt={season.alt}
            style={{ objectPosition: season.focus }} unoptimized loading="eager" />
          <div className="honor-copy">
            <p>RMUL {season.year} <span>/</span> {season.station}</p>
            <h3>{event.replace("3V3 · ", "").replace(" · 十六强", "")} <em>{grade}</em></h3>
            <div>RoboMaster 高校联盟赛{season.feature === "robotResults" ? " · 3V3 " + robotTitle : ""}</div>
            <footer>
              {replay && <button type="button" onClick={() => setPlaying(true)} aria-label={season.year + " 赛季回放，" + replay.title}>
                <span aria-hidden="true">▶</span>赛季回放</button>}
              {season.schoolReport && <a href={season.schoolReport} target="_blank" rel="noreferrer">学校报道 ↗</a>}
            </footer>
          </div>
        </div>
        <div className="honor-results" aria-live="polite">
          <AwardList title={season.station + " · 赛事成绩"} results={season.stationResults} />
          <AwardList title={robotTitle} results={season.robotResults} />
        </div>
      </div>
    </div>
    {playing && replay && open && <FilmPlayer film={replay} onClose={() => setPlaying(false)} />}
  </div>;
}
