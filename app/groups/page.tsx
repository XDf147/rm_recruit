import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GROUP_DETAILS } from "../../lib/groups";
import { PublicFooter, PublicHeader } from "../components/PublicHeader";

export const metadata: Metadata = { title: "组别介绍" };

const portraits = {
  mechanical: "wiring",
  control: "pit",
  hardware: "bench",
  algorithm: "launch",
  operations: "sideline",
};

export default function GroupsPage() {
  return <div className="group-directory">
    <PublicHeader active="groups" />
    <main className="directory-main">
      <header><div><small>TEAM DIRECTORY</small><h1>组别介绍</h1></div><p>从第一张图纸到赛场边，看看五个组怎样一起造车、参赛。</p></header>
      <div className="directory-grid">{GROUP_DETAILS.map((group, i) => (
        <Link href={`/groups/${group.slug}`} key={group.slug} className="directory-card">
          <Image src={`/images/field/${portraits[group.slug]}.webp`} alt="" fill sizes="(max-width: 850px) 100vw, 33vw" />
          <span aria-hidden="true">0{i + 1} <b>↗</b></span>
          <div><small>{group.studio}</small><h2>{group.name}</h2><p>{group.role}</p></div>
        </Link>
      ))}</div>
      <aside className="directory-apply"><p>还没确定方向？投递时可以选择“不确定”，和队员聊过再决定。</p><Link href="/apply">加入战队 ↗</Link></aside>
    </main>
    <PublicFooter />
  </div>;
}
