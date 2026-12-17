"use client";

import { useEffect, useRef, useState } from "react";
import { MediaGallery } from "./MediaGallery";
import { MediaTheater } from "./MediaTheater";
import { useShowcase } from "./ShowcaseDeck";

export function MediaScene() {
  const { current } = useShowcase();
  const [video, setVideo] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  function returnToGallery() {
    setVideo(false);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (!video || current !== "media") return;
    back.current?.focus({ preventScroll: true });
    function key(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector("dialog[open]")) {
        event.preventDefault(); returnToGallery();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [video, current]);

  return <div className="media-room" data-page={video ? "video" : "home"}>
    <div className="media-overview" inert={video} aria-hidden={video}>
      <MediaGallery active={!video && current === "media"}>
        <button type="button" ref={trigger} onClick={() => setVideo(true)}>放映室 <span>▶</span></button>
      </MediaGallery>
    </div>
    <div className="media-viewer" data-open={video} inert={!video} aria-hidden={!video} role="region" aria-label="战队放映室" data-chapter-scroll={video ? "" : undefined}>
      <div className="media-return">
        <button ref={back} type="button" className="media-back" onClick={returnToGallery}>← 返回历程</button>
        <a className="media-library" href="/archive/video" target="_blank" rel="noreferrer">全部影像 ↗</a>
      </div>
      {video && current === "media" && <MediaTheater />}
    </div>
  </div>;
}
