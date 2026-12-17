import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GROUP_DETAILS } from "../../../lib/groups";
import { PublicFooter, PublicHeader } from "../../components/PublicHeader";
import { GroupDetails, GroupNav } from "../GroupDetails";

type GroupPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GROUP_DETAILS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({ params }: GroupPageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = GROUP_DETAILS.find((item) => item.slug === slug);
  return group ? { title: `${group.name}｜组别介绍`, description: group.description } : {};
}

export default async function GroupProfilePage({ params }: GroupPageProps) {
  const { slug } = await params;
  const groupIndex = GROUP_DETAILS.findIndex((item) => item.slug === slug);
  if (groupIndex < 0) notFound();

  const group = GROUP_DETAILS[groupIndex];
  return (
    <div className={`site profile-page unit-theme-${group.slug}`}>
      <PublicHeader active="groups" />
      <GroupNav group={group} key={group.slug} />
      <main><GroupDetails group={group} key={group.slug} /></main>
      <PublicFooter />
    </div>
  );
}
