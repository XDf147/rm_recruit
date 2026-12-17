import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("uses a self-hosted standalone Docker build", async () => {
  const [config, dockerfile, compose, packageJson] = await Promise.all([
    read("next.config.ts"), read("Dockerfile"), read("docker-compose.yml"), read("package.json"),
  ]);
  assert.match(config, /output:\s*"standalone"/);
  assert.match(dockerfile, /FROM node:22-bookworm-slim AS runner/);
  assert.match(dockerfile, /VOLUME \["\/data"\]/);
  assert.match(compose, /rm-recruit-data:\/data/);
  assert.doesNotMatch(packageJson, /vinext|wrangler|cloudflare/i);
});

test("keeps applicant and admin surfaces separate", async () => {
  const [home, intro, applicant, admin, publicApi, protectedApi] = await Promise.all([
    read("app/page.tsx"), read("app/showcase/IndexScene.tsx"), read("app/apply/page.tsx"), read("app/admin/page.tsx"),
    read("app/api/applications/route.ts"), read("app/api/admin/applications/route.ts"),
  ]);
  assert.match(home, /<Scene id="index"><IndexScene/);
  assert.match(intro, /href="\/apply"/);
  assert.match(applicant, /<ApplicationForm/);
  assert.match(admin, /getCurrentAdmin/);
  assert.match(admin, /redirect\("\/admin\/login"\)/);
  assert.doesNotMatch(publicApi, /export function GET/);
  assert.match(protectedApi, /getRequestAdmin/);
});

test("requires PDF resumes and uses the hardware and algorithm groups", async () => {
  const [form, uploadApi, groups, database] = await Promise.all([
    read("app/apply/ApplicationForm.tsx"), read("app/api/applications/route.ts"),
    read("lib/groups.ts"), read("db/index.ts"),
  ]);
  assert.match(form, /name="resume" type="file" required/);
  assert.match(uploadApi, /signature !== "%PDF-"/);
  assert.match(uploadApi, /PDF 简历为必交项目/);
  assert.match(uploadApi, /投递表单格式无效/);
  assert.match(uploadApi, /new Set/);
  assert.match(groups, /"硬件组"/);
  assert.match(groups, /"算法组"/);
  assert.doesNotMatch(groups, /视觉组/);
  assert.match(database, /UPDATE applications SET primary_group = '算法组' WHERE primary_group = '视觉组'/);
  assert.doesNotMatch(database, /SET primary_group = '硬件组' WHERE primary_group = '算法组'/);
});

test("enforces captain and group-leader access server-side", async () => {
  const [auth, applications, accounts] = await Promise.all([
    read("lib/auth.ts"), read("lib/applications.ts"), read("app/api/admin/accounts/route.ts"),
  ]);
  assert.match(auth, /admin\.role === "captain"/);
  assert.match(auth, /primaryGroup === "不确定"/);
  assert.match(applications, /primary_group = \? OR secondary_group = \?/);
  assert.match(accounts, /admin\.role !== "captain"/);
});

test("provides clickable group profiles with group media", async () => {
  const [overview, profile, groups, applicant] = await Promise.all([
    read("app/groups/page.tsx"), read("app/groups/[slug]/page.tsx"),
    read("lib/groups.ts"), read("app/apply/page.tsx"),
  ]);
  assert.match(overview, /href={`\/groups\/\${group\.slug}`}/);
  assert.match(profile, /generateStaticParams/);
  assert.doesNotMatch(profile, /IMAGE PLACEHOLDER|IMAGE SLOT|图片预留位/);
  assert.match(profile, /unit-theme-\${group\.slug}/);
  assert.match(groups, /slug: "mechanical"/);
  assert.match(groups, /slug: "algorithm"/);
  assert.match(applicant, /initialGroup={initialGroup}/);
});

test("connects the six homepage chapters and provides the available robot portraits", async () => {
  const [home, content] = await Promise.all([read("app/page.tsx"), read("app/showcase/content.ts")]);
  assert.deepEqual([...home.matchAll(/<Scene id="([^"]+)"/g)].map((match) => match[1]),
    ["index", "information", "operator", "world", "media", "more"]);

  const expected = {
    infantry: "robots/rmul26-infantry", hero: "robots/rmul26-hero", engineer: "robots/rmul26-engineer",
    sentry: "robots/rmul26-sentry", aerial: "robots/polar-aerial", dart: "robots/polar-dart",
  };
  for (const [id, portrait] of Object.entries(expected)) {
    const path = `/images/${portrait}.webp`;
    assert.ok(content.includes(`id: "${id}", image: "${path}"`));
    const asset = await readFile(new URL(`public${path}`, root));
    assert.equal(asset.toString("ascii", 8, 12), "WEBP");
    assert.ok(asset.includes("ALPH"), id + " needs transparency");
  }
});

test("lists the team seasons in order and ships their photos locally", async () => {
  const history = await read("app/showcase/seasons.ts");
  const entries = history.split(/\byear: /).slice(1);
  const years = entries.map((entry) => Number.parseInt(entry, 10));
  assert.deepEqual(years.slice(0, 4), [2023, 2024, 2025, 2026]);
  for (const [index, entry] of entries.entries()) {
    if (index) assert.ok(years[index] > years[index - 1]);
    const photos = [...entry.matchAll(/photo\("([^"]+)", "([^"]+)"\)/g)];
    assert.ok(photos.length, "Missing photos for " + years[index]);
    for (const [, file] of photos) {
      const asset = await readFile(new URL("public/images/field/" + file + ".webp", root));
      assert.equal(asset.toString("ascii", 8, 12), "WEBP", file);
    }
  }
});

test("pairs each group scene with a distinct local photo", async () => {
  const { GROUP_DETAILS, GROUP_NAMES } = await import("../lib/groups.ts");
  assert.deepEqual(GROUP_DETAILS.map(group => group.name), GROUP_NAMES);
  for (const group of GROUP_DETAILS) {
    assert.equal(group.work.length, group.media.length, group.slug);
    assert.ok(group.work.length > 1);
    assert.equal(new Set(group.media.map(photo => photo.src)).size, group.media.length);
    for (const photo of group.media) {
      assert.ok(photo.alt.trim());
      assert.ok((await stat(new URL("public" + photo.src, root))).isFile(), photo.src);
    }
  }
});

test("pairs each skill with a different local workshop photo", async () => {
  const { GROUP_DETAILS } = await import("../lib/groups.ts");
  const skills = await read("app/groups/Skill.tsx");
  const photos = Array.from(skills.matchAll(/photo: \{ src: "([^"]+)", alt: "[^"]+"/g), match => match[1]);
  assert.equal(photos.length, GROUP_DETAILS.flatMap(group => group.skills).length);
  assert.equal(new Set(photos).size, photos.length);
  for (const src of photos) {
    assert.ok((await stat(new URL("public" + src, root))).isFile(), src);
  }
});

test("shows the same group details inside the chapter and on standalone pages", async () => {
  const [chapter, page, details] = await Promise.all([
    read("app/showcase/WorldScene.tsx"), read("app/groups/[slug]/page.tsx"), read("app/groups/GroupDetails.tsx"),
  ]);
  assert.match(chapter, /<GroupDetails group={group} inline/);
  assert.doesNotMatch(chapter, /href={`\/groups\//);
  assert.match(page, /<GroupDetails group={group}/);
  assert.doesNotMatch(details, /group\.pipeline|工作流程|我们的工作流/);
  assert.match(details, /<h2 id="toolbox-title">工具与技能<\/h2>/);
  assert.doesNotMatch(details, /group\.fit|适合这样的你|WHO FITS HERE/);
  for (const field of ["work", "skills", "media"]) {
    assert.ok(details.includes("group." + field), field);
  }
});

test("honor seasons have separate event and robot sources, local photos and matching replays", async () => {
  const { honors } = await import("../app/showcase/honors.ts");
  const { tournaments } = await import("../app/showcase/rmul.ts");
  assert.deepEqual(honors.map(s => s.year), [2026, 2025, 2024, 2023]);
  for (const season of honors) {
    const tournament = tournaments.find(t => t.year === season.year);
    assert.equal(tournament.station, season.station);
    assert.ok(tournament.matches.length);
    assert.ok((await stat(new URL("public" + season.image, root))).isFile());
    assert.notEqual(season.stationResults.announcement, season.robotResults.announcement);
    for (const { awards, announcement } of [season.stationResults, season.robotResults]) {
      assert.ok(Number.isInteger(announcement) && awards.length);
      assert.equal(new Set(awards.map(([event]) => event)).size, awards.length);
    }
  }
  assert.deepEqual(honors[0].robotResults.awards[0], ["3V3 · 英雄机器人", "一等奖"]);
  assert.deepEqual(honors[3].robotResults.awards[0], ["3V3 · 步兵机器人", "一等奖"]);
});

test("the team story follows successive cohorts and returns to the opening photograph", async () => {
  const { story, storyDuration, chapters, nightPhoto } = await import("../app/showcase/story.ts");
  const { seasons } = await import("../app/showcase/seasons.ts");
  assert.equal(story[0].at, 0);
  assert.equal(storyDuration, 184_000);
  assert.deepEqual(chapters.map(({ chapter }) => chapter), ["序章", "建队", "新生", "广西", "四川", "传承", "合影"]);
  assert.equal(story[0].photo, nightPhoto);
  assert.equal(story.findLast(s => s.photo)?.photo, nightPhoto);
  assert.equal(story[0].layout, "opening");
  assert.equal(story.find(s => s.place?.includes("福建站"))?.photo, "/images/field/last.webp");
  const script = story.flatMap(({ title, line, place, echo, narration }) =>
    [title, place, line, echo?.line, narration]).filter(Boolean).join(" ");
  assert.doesNotMatch(script, /我(?!们)|最后一舞/);
  assert.doesNotMatch(script, /这张合影，是一位学长拍的|换我们拍给他看/);
  const montage = story.filter(s => s.at >= 142_000 && s.at < 158_000);
  assert.ok(montage.length && montage.every(s => s.layout === "album" && !s.line && !s.narration && !s.echo));
  assert.doesNotMatch(await read("app/showcase/TeamStory.tsx"), /队员自述/);
  assert.match(script, /深圳北理莫斯科大学第一支参加机器人赛事的学生组织/);
  assert.match(script, /差了几名。 就差了几名。/);
  assert.match(script, /7 个胜利点 我们没能出线/);
  assert.match(script, /五个同届的新生/);
  assert.match(script, /两人留了下来/);
  assert.match(script, /每一届北极熊/);
  assert.match(story.at(-1).title, /星辰大海/);
  assert.ok((await stat(new URL("public/media/lights-on.mp3", root))).size > 0);
  assert.match(await read("public/media/lights-on.zh.vtt"), /--> 00:03:04.000/);
  for (const [index, shot] of story.entries()) {
    const length = (story[index + 1]?.at ?? storyDuration) - shot.at;
    assert.ok(length >= 5_000);
    if (shot.echo) assert.ok(shot.echo.after >= 2_000 && length - shot.echo.after >= 2_000);
    if (!shot.photo) continue;
    assert.ok((await stat(new URL("public" + shot.photo, root))).size > 0);
    const season = seasons.find(({ photos }) => photos.some(({ src }) => src === shot.photo));
    if (season && ["广西","四川"].includes(shot.chapter)) assert.equal(shot.chapter + "站", season.stop);
  }
});

test("the photo wall holds for four seconds and dissolves before the final title", async () => {
  const { albumFrame, story, storyDuration } = await import("../app/showcase/story.ts");
  assert.deepEqual(albumFrame(170_000), { cameraMs: 28_000, opacity: 1 });
  for (const t of [171_000, 173_000, 175_000]) {
    assert.deepEqual(albumFrame(t), { cameraMs: 29_000, opacity: 1 });
  }
  // Sample out of order as well, so a backwards seek restores the wall and its opacity.
  for (const [t, opacity] of [[177_000, .5], [179_000, 0], [178_000, .15625], [176_000, .84375]]) {
    assert.deepEqual(albumFrame(t), { cameraMs: 29_000, opacity });
  }
  const ending = story.at(-1);
  assert.equal(ending.layout, "ending");
  assert.equal(ending.at, 179_000);
  assert.equal(storyDuration - ending.at, 5_000);
  assert.equal(story.findLast(s => s.at < ending.at).layout, "album");
});

test("the album has four seasons and one photo per slot in both orientations", async () => {
  const { albumLayout, portraits } = await import("../app/showcase/albumLayout.ts");
  const { nightPhoto } = await import("../app/showcase/story.ts");
  assert.deepEqual(portraits.filter(p => p.label).map(p => p.label.slice(0, 4)), ["2023","2024","2025","2026"]);
  assert.equal(portraits.length, 8);
  const large = [...portraits, { x: 0, y: 0, src: nightPhoto }];
  for (const vertical of [true, false]) {
    const { tiles, cols, rows } = albumLayout(vertical);
    const slots = [...tiles, ...large];
    assert.equal(slots.length, vertical ? 69 : 73);
    assert.equal(new Set(slots.map(p => p.src)).size, slots.length);
    assert.equal(tiles.length + 4 * large.length, cols * rows);
    const cells = slots.flatMap(p => {
      const offsets = large.includes(p) ? [-.5, .5] : [0];
      return offsets.flatMap(dx => offsets.map(dy => [p.x + dx, p.y + dy]));
    });
    assert.equal(new Set(cells.map(([x, y]) => [x, y].join(","))).size, cells.length);
    assert.ok(cells.every(([x, y]) => Math.abs(x) < cols / 2 && Math.abs(y) < rows / 2));
    for (const p of slots) {
      assert.ok((await stat(new URL("public" + p.src, root))).size > 0);
      if (p.original) assert.ok((await stat(new URL("public" + p.original, root))).size > 0);
    }
    for (const tile of tiles) assert.match(tile.src, /^\/images\/album\/.+\.webp$/);
  }
});
