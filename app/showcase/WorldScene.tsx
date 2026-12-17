"use client";

import { useEffect, useRef, useState } from "react";
import { GROUP_DETAILS } from "../../lib/groups";
import { GroupDetails, GroupNav } from "../groups/GroupDetails";
import { useShowcase } from "./ShowcaseDeck";

export function WorldScene() {
  const { current, interactive, previous } = useShowcase();
  const [index, setIndex] = useState(0);
  const reader = useRef<HTMLDivElement>(null);
  const group = GROUP_DETAILS[index];
  const active = current === "world" && interactive;

  function choose(n: number) {
    reader.current?.scrollTo({ top: 0, behavior: "instant" });
    setIndex(n);
  }

  useEffect(() => {
    if (!active) return;
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      choose((index + (e.key === "ArrowRight" ? 1 : -1) + GROUP_DETAILS.length) % GROUP_DETAILS.length);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, index]);

  return <div className="world-panel">
    <GroupNav group={group} onChoose={choose} />
    <div className="world-reader" ref={reader} data-chapter-scroll role="region" aria-label={group.name + "介绍"}>
      {(current === "world" || previous === "world") && <GroupDetails group={group} inline active={active} key={group.slug} />}
    </div>
  </div>;
}
