import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { APPLICATION_GROUPS } from "../../lib/groups";
import { PublicFooter, PublicHeader } from "../components/PublicHeader";
import { ApplicationForm } from "./ApplicationForm";
import styles from "./apply.module.css";

export const metadata: Metadata = { title: "加入战队" };

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ group?: string }> }) {
  const requestedGroup = (await searchParams).group;
  const initialGroup = typeof requestedGroup === "string" && (APPLICATION_GROUPS as readonly string[]).includes(requestedGroup) ? requestedGroup : undefined;

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <main className={`site apply-shell ${styles.page}`}>
        <PublicHeader active="apply" />
        <div className={styles.layout}>
          <header className={styles.hero}>
            <picture>
              <source media="(max-width: 900px)" srcSet="/images/field/cockpit.webp" />
              <Image src="/images/field/teammates.webp" alt="" fill loading="eager" fetchPriority="high"
                quality={88} sizes="(max-width: 900px) 100vw, max(41vw, 65vh)" />
            </picture>
            <div className={styles.identity}>
              <div className={styles.kicker}>SMBU ROBOMASTER TEAM</div>
              <div className={styles.display} aria-hidden="true">JOIN <span>US</span></div>
              <h1>加入北极熊机器人战队</h1>
            </div>
          </header>
          <ApplicationForm initialGroup={initialGroup} />
        </div>
        <PublicFooter />
      </main>
    </ViewTransition>
  );
}
