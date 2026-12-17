"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

const slides = [
  { file: "cockpit", alt: "广西站操作席，身穿北极熊队服的队员并肩坐在屏幕前", focus: "40% 55%" },
  { file: "court", alt: "四川站，机器人在赛场上相遇", focus: "84% 42%" },
  { file: "laptop", alt: "广东站训练赛，队员围坐在电脑旁讨论", focus: "54% 38%" },
  { file: "last", alt: "福建站，两名队员在场边检查机器人", focus: "49% 56%" },
];

export function IndexSlideshow({ active }: { active: boolean }) {
  const [frame, setFrame] = useState({ current: 0, previous: -1 });
  const [ready, setReady] = useState<boolean[]>([]);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  function select(n: number) {
    if (ready[n] && n !== frame.current) setFrame({ current: n, previous: frame.current });
  }

  // 进度条和镜头共用 CSS 时钟，暂停后从原位置继续。
  function advance() {
    for (let offset = 1; offset < slides.length; offset++) {
      const next = (frame.current + offset) % slides.length;
      if (ready[next]) { select(next); return; }
    }
  }

  return <div className="index-reel" data-running={active && !paused && !hidden}>
    <div className="index-photo">
      {slides.map((slide, n) => (
        <Image key={slide.file} src={`/images/field/${slide.file}.webp`} alt={slide.alt} fill
          aria-hidden={n !== frame.current}
          data-frame={n === frame.current ? "current" : n === frame.previous ? "previous" : "idle"}
          style={{ "--focus": slide.focus } as CSSProperties}
          sizes="(orientation: portrait) max(100vw, 105vh), max(82vw, 160vh)"
          quality={88} loading={n === 0 ? "eager" : "lazy"} fetchPriority={n === 0 ? "high" : "low"}
          onTransitionEnd={(event) => {
            if (event.propertyName === "opacity" && n === frame.current) {
              setFrame({ current: n, previous: -1 });
            }
          }}
          onLoad={() => setReady((values) => { const next = values.slice(); next[n] = true; return next; })} />
      ))}
    </div>
    <div className="reel-controls" role="group" aria-label="首页幻灯片">
      {slides.map((slide, n) => (
        <button type="button" key={slide.file} className="reel-step" disabled={!ready[n]}
          aria-label={`第 ${n + 1} 张，${slide.alt}`} aria-pressed={n === frame.current}
          onClick={() => select(n)}>
          <i onAnimationIteration={advance} />
        </button>
      ))}
      <button type="button" className="reel-toggle" onClick={() => setPaused(!paused)}
        aria-label={paused ? "继续播放幻灯片" : "暂停幻灯片"} data-paused={paused}><i /></button>
    </div>
  </div>;
}
