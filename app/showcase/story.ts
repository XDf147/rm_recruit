export type StoryShot = {
  at: number;
  chapter: string;
  place?: string;
  title?: string;
  line: string;
  narration?: string;
  photo?: string;
  focus?: string;
  layout?: "opening" | "panorama" | "origin" | "blueprint" | "silence" | "score" | "relay" | "album" | "ending";
  effect?: "five" | "vision" | "wish" | "finale";
  // 第二句话单独落下，画面和旁白共用同一个切点。
  echo?: { after: number; line: string };
};

export const storyTitle = "等一场金色的雨";
export const albumStart = 142_000;
export const albumWide = 171_000;
export const albumFadeStart = albumWide + 4_000;
export const albumEnd = albumFadeStart + 4_000;
export const storyDuration = albumEnd + 5_000;
export const nightPhoto = "/images/field/lights-on.png";
const field = (name: string) => "/images/field/" + name + ".webp";

// 镜头到位后只改变整面墙的不透明度。暂停和跳转时均从短片时间直接还原。
export function albumFrame(time: number) {
  const p = Math.max(0, Math.min(1, (time - albumFadeStart) / (albumEnd - albumFadeStart)));
  return {
    cameraMs: Math.max(0, Math.min(time, albumWide) - albumStart),
    opacity: 1 - p * p * (3 - 2 * p),
  };
}

// “我们”指历届北极熊。个人的经历和感受留给相应的队员，不把某一届的首次参赛写成战队首赛。
export const story: readonly StoryShot[] = [
  {
    at: 0, chapter: "序章", layout: "opening", photo: nightPhoto,
    title: storyTitle,
    line: "我们是深北莫北极熊战队。",
    echo: { after: 3_200, line: "一张合影，装不下我们。" },
  },
  {
    at: 7_000, chapter: "建队", layout: "origin",
    title: "我们也能上场吗？", place: "2021 · 疫情期间 · 线上参赛",
    line: "深北莫 RoboMaster 北极熊战队成立。\n我们是深圳北理莫斯科大学第一支参加机器人赛事的学生组织。",
    narration: "我们也能上场吗？二零二一年，北极熊战队成立。那年，比赛在线上打。",
  },
  {
    at: 15_000, chapter: "建队", layout: "blueprint",
    place: "2022 · 第一次到现场",
    line: "头一回把自己造的车推到场边，\n我们才知道，还有好多东西要学。",
    narration: "第一次到现场，我们才知道，还有好多东西要学。",
  },
  {
    at: 21_000, chapter: "建队", place: "2023 · 广东站", photo: field("team"), focus: "46% 23%",
    line: "广东站合影，\n我们把中间的位置留给了机器人。",
  },
  {
    at: 26_000, chapter: "新生", place: "2024 · 福建站", photo: field("last"), focus: "51% 48%",
    line: "上场前，我们又把三号车检查了一遍。",
    echo: { after: 4_100, line: "这一站，我们打进了十六强。" },
  },
  {
    at: 33_500, chapter: "新生", photo: field("connect"), focus: "53% 52%",
    title: "刚入队，就得当主力",
    line: "那年秋天，我们正赶上青黄不接。\n刚上大一的队友，边学边把车做了出来。",
    narration: "那年秋天，队里青黄不接。刚上大一的队友就得当主力。",
  },
  {
    at: 40_000, chapter: "新生", photo: field("bench"), focus: "55% 40%", effect: "five",
    line: "其中有五个同届的新生，一起熬夜调车。\n车还没调顺，人先成了好哥们。",
    narration: "五个新生一起熬夜调车。车还没调顺，人先成了好哥们。",
  },
  {
    at: 46_500, chapter: "广西", place: "2025 · 广西站", photo: field("grid"), focus: "46% 47%",
    title: "新队员第一次上场",
    line: "有人调工程，有人调英雄和步兵。\n这一仗，我们打得有些磕绊。",
    narration: "广西站，新队员第一次上场。这一仗，我们打得有些磕绊。",
  },
  {
    at: 53_500, chapter: "广西", photo: field("deploy"), focus: "50% 45%",
    line: "从广西回来，我们还想再打一场。",
  },
  {
    at: 60_000, chapter: "广西", place: "冲击 RMUC", photo: field("lineup"), focus: "51% 45%", effect: "wish",
    line: "那是学长在队里的最后一年。\n我们想和他一起，看一场金色的雨。",
    narration: "那年冲击 R M U C，正赶上学长的最后一年。我们想和他一起，看场金色的雨。",
  },
  {
    at: 68_000, chapter: "广西", layout: "silence",
    line: "差了几名。",
    echo: { after: 3_500, line: "就差了几名。" },
  },
  {
    at: 76_000, chapter: "四川", place: "新赛季 · 备赛区", photo: field("huddle"), focus: "57% 44%",
    title: "学长，这车怎么调？",
    line: "去年还在问这句话的那批新生，\n今年已经蹲在车边，教下一届了。",
    narration: "学长，这车怎么调？去年问这话的新生，今年已经蹲在车边，教下一届了。",
  },
  {
    at: 84_000, chapter: "四川", place: "2026 · 四川站", photo: field("court"), effect: "vision",
    line: "场下，我们一起调视觉、调导航。\n场上，接连拿下击杀，真痛快。",
    narration: "四川站，我们在场上接连拿下击杀，真痛快。",
  },
  {
    at: 90_000, chapter: "四川", photo: field("pit"), focus: "39% 45%",
    line: "比赛中途，三台 Mini PC 先后烧了。\n我们一下子乱了手脚。",
    narration: "比赛中途，三台小主机先后烧了。我们一下子乱了手脚。",
  },
  {
    at: 96_000, chapter: "四川", photo: "/images/groups/mechanical/机械组1.jpg", focus: "28% 40%",
    line: "那几晚，我们在篮球场通宵调车。\n有队友一天只睡了一个小时。",
  },
  {
    at: 103_000, chapter: "四川", photo: field("waiting"), focus: "58% 35%",
    line: "可车一上场，\n我们又挤到场边，一起抬起头。",
  },
  {
    at: 108_000, chapter: "四川", layout: "score", photo: field("sideline"), focus: "45% 46%",
    title: "7 个胜利点",
    line: "我们没能出线。\n那一年，也没有机会再冲 RMUC 了。",
    narration: "七个胜利点。我们没出线。那年，也没机会再冲 R M U C 了。",
  },
  {
    at: 115_000, chapter: "四川", photo: field("together"), focus: "60% 44%",
    line: "后来有队友说，四川那趟最累。",
    echo: { after: 3_700, line: "也最开心。" },
  },
  {
    at: 122_000, chapter: "传承", place: "又到新队员报到的日子", layout: "relay",
    line: "当年一起熬夜的五个人，上大三了。\n其中两人留了下来，接着带下一届。",
    narration: "当年一起熬夜的五个人，上大三了。其中两人留了下来，接着带下一届。",
  },
  {
    at: 129_500, chapter: "传承", photo: "/images/groups/mechanical/平步装配.jpg", focus: "54% 44%",
    line: "队里又热闹起来了。\n机械、电控、硬件、算法，围着一台车忙。",
    narration: "队里又热闹起来了。机械、电控、硬件、算法，围着一台车忙。",
  },
  {
    at: 136_000, chapter: "传承", photo: field("camera"), focus: "45% 50%",
    line: "还有运营组的队友。\n他们在镜头后面，拍下了这些日子。",
  },
  {
    at: albumStart, chapter: "合影", layout: "album", line: "",
  },
  {
    at: 151_000, chapter: "合影", layout: "album", line: "",
  },
  {
    at: 158_000, chapter: "合影", layout: "panorama", photo: nightPhoto, effect: "finale",
    line: "我们想站上 RMUC 的赛场，\n把那场金色的雨，拍给每一届北极熊。",
    narration: "我们想站上 R M U C，把金色的雨拍给每一届北极熊。",
  },
  {
    at: 164_500, chapter: "合影", layout: "album", line: "",
  },
  {
    at: albumEnd, chapter: "合影", layout: "ending", place: "深北莫北极熊战队",
    title: "星辰大海",
    line: "下一张合影，给你留个位置。",
  },
];

export const chapters = story.flatMap(({ chapter, at }, index) =>
  story[index - 1]?.chapter === chapter ? [] : [{ chapter, at, index }]
);
