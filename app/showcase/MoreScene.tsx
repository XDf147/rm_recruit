"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GROUP_DETAILS, groupCovers } from "../../lib/groups";
import { Icon, type IconName } from "../components/Icon";
import { SiteDialog } from "../components/SiteDialog";
import { channels, teamEmail } from "./content";
import { HonorsArchive } from "./HonorsArchive";
import { useShowcase } from "./ShowcaseDeck";

const doors = [
  { id: "apply", name: "加入战队", en: "RECRUITMENT", icon: "apply", image: "/images/field/test.webp" },
  { id: "honors", name: "荣誉档案", en: "TEAM HONORS", icon: "layers", image: "/images/field/celebration.webp" },
  { id: "contact", name: "联系战队", en: "CONTACT US", icon: "mail", image: "/images/field/teammates.webp" },
] as const satisfies ReadonlyArray<{ id: string; name: string; en: string; icon: IconName; image: string }>;
type Topic = "apply" | "honors";

export function MoreScene() {
  const { current, interactive } = useShowcase();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [inside, setInside] = useState(false);
  const [contact, setContact] = useState(false);
  const [index, setIndex] = useState(0);
  const back = useRef<HTMLButtonElement>(null);
  const covers = useRef<HTMLDivElement>(null);
  const group = GROUP_DETAILS[index];
  const hiring = topic === "apply";
  function choose(id: Topic) { setTopic(id); setInside(true); }
  function returnToDoors() {
    setInside(false);
    if (location.hash === "#honors") history.replaceState(history.state, "", "#more");
    requestAnimationFrame(() => covers.current?.querySelector<HTMLElement>('[data-door="' + topic + '"]')?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    function fromHash() {
      setContact(location.hash === "#contact");
      if (location.hash === "#honors") { setTopic("honors"); setInside(true); }
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  useEffect(() => {
    if (!inside || !interactive || current !== "more") return;
    back.current?.focus({ preventScroll: true });
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        e.preventDefault();
        setInside(false);
        if (location.hash === "#honors") history.replaceState(history.state, "", "#more");
        requestAnimationFrame(() => covers.current?.querySelector<HTMLElement>('[data-door="' + topic + '"]')?.focus({ preventScroll: true }));
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [inside, current, interactive, topic]);

  const options = GROUP_DETAILS.map((item) => item.name);
  return <>
    <div className="more-home" data-open={!inside} inert={inside}>
      <div className="more-doors" ref={covers}>{doors.map((item) => {
        // cover 按高度铺满竖幅时，横图需要按原始宽高比提供足够的像素。
        const sizes = item.id === "contact"
          ? "(orientation: portrait) 100vw, max(36vw, 62vh)"
          : "(orientation: portrait) max(100vw, 45vh), max(36vw, 135vh)";
        const content = <>
          <picture>
            {item.id === "contact" && <source media="(orientation: portrait)" srcSet="/images/field/huddle.webp" />}
            <Image src={item.image} alt="" fill quality={88} sizes={sizes} />
          </picture>
          <div className="door-word">
            <Icon name={item.icon} />
            <span><strong>{item.name}</strong><small>{item.en}</small><i>VIEW MORE ›</i></span>
          </div>
        </>;
        return item.id === "contact" ? <a className="more-door" key={item.id} href="/#contact" target="_blank" rel="noreferrer">{content}</a> :
          <button className="more-door" type="button" data-door={item.id} key={item.id} onClick={() => choose(item.id)}>{content}</button>;
      })}</div>
      <div className="screen-word" aria-hidden="true">MORE CONTENT</div>
    </div>
    {topic && <div className="more-topic" role="region" aria-label={hiring ? "加入战队" : "荣誉档案"} data-open={inside} inert={!inside}>
      {!hiring ? <HonorsArchive back={back} onBack={returnToDoors} open={inside && current === "more" && interactive} /> : <>
        <Image key={group.slug} className="topic-cover" quality={88} src={groupCovers[group.slug]} fill sizes="max(100vw, 150vh)" alt="" />
        <div className="topic-tabs" role="group" aria-label="选择招新组别">{options.map((label,n) => <button type="button" key={label} aria-pressed={n === index} onClick={() => setIndex(n)}>{label}<b>›</b></button>)}</div>
        <div className="screen-word" aria-hidden="true">RECRUITMENT</div>
        <div className="topic-copy" key={"copy-" + group.slug}>
          <small>{group.studio}</small><h2>{group.name}</h2>
          <p>{group.fit}</p>
          <a className="topic-action" href={"/groups/" + group.slug} target="_blank" rel="noreferrer">查看组别档案 ↗</a>
          <Link className="topic-primary" href="/apply">在线投递 <b>›</b></Link>
        </div>
        <div className="topic-progress" role="group" aria-label="切换主题">{options.map((label,n) => <button type="button" key={label} aria-label={label} aria-pressed={n === index} onClick={() => setIndex(n)} />)}</div>
        <button className="topic-back" ref={back} type="button" onClick={returnToDoors}>‹ 返回 <small>GO BACK</small></button>
      </>}
    </div>}
    {contact && interactive && current === "more" && <SiteDialog title="联系战队" label="CONTACT US" onClose={() => { setContact(false); if (location.hash === "#contact") history.replaceState(history.state, "", "#more"); }}>
      <div className="archive-list">
        <a href={channels.email}><small>EMAIL</small><span>{teamEmail}</span><b>↗</b></a>
        <a href={channels.bilibili} target="_blank" rel="noreferrer"><small>BILIBILI</small>住在实验室的北极熊<b>↗</b></a>
        <a href={channels.github} target="_blank" rel="noreferrer"><small>GITHUB</small>北极熊开源社区<b>↗</b></a>
      </div>
    </SiteDialog>}
  </>;
}
