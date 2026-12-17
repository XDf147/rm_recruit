export type ArchivePhoto = { src: string; title: string };

function photo(file: string, title: string): ArchivePhoto {
  return { src: "/images/field/" + file + ".webp", title };
}

export const seasons = [
  {
    year: 2023, stop: "广东站", date: "2023.04", title: "从训练赛到合影",
    story: "4 月 21 日，队员们围着一台电脑席地而坐。第二天，参加 1V1 和 3V3 的队员在场边留下了合影。",
    photos: [
      photo("team", "广东站 · 队员与机器人合影"),
      photo("laptop", "训练赛 · 场边讨论"),
      photo("test", "训练赛 · 联调现场"),
      photo("seats", "训练赛 · 并肩坐在操作席"),
      photo("flag", "广东站 · 校旗下的合影"),
    ],
  },
  {
    year: 2024, stop: "福建站", date: "2024.04 / 10", title: "从赛场到校园",
    story: "4 月，北极熊在福建站对阵浙江师范大学。10 月，队员把机器人带到深北莫科学知识文化节，让小朋友也试了试遥控器。",
    photos: [
      photo("last", "福建站 · 开赛前的最后检查"),
      photo("check", "福建站 · 场边集合"),
      photo("match", "福建站 · 对阵浙江师范大学"),
      photo("campus", "科学知识文化节 · 校园展台"),
      photo("hands", "科学知识文化节 · 接过遥控器"),
    ],
  },
  {
    year: 2025, stop: "广西站", date: "2025.03", title: "场内场外，同一支队伍",
    story: "队员们蹲在场上检查机器人，两名队友并肩坐在操作席。场边的镜头还抓到了队员握拳欢呼的一刻。",
    photos: [
      photo("celebration", "广西站 · 场边的欢呼"),
      photo("grid", "广西站 · 赛前准备"),
      photo("cockpit", "广西站 · 操作席上的队员"),
      photo("duel", "广西站 · 红蓝相遇"),
      photo("lineup", "广西站 · 赛后合照"),
    ],
  },
  {
    year: 2026, stop: "四川站", date: "2026.04", title: "候场区的目光",
    story: "备赛时，几名队员围着机器人和电脑坐成一圈。到了场边，穿着北极熊马甲的队员们又一齐抬头，望向同一个方向。",
    photos: [
      photo("waiting", "四川站 · 场边观赛"),
      photo("pit", "四川站 · 备赛区的工作台"),
      photo("huddle", "四川站 · 场边讨论"),
      photo("together", "四川站 · 等待入场"),
      photo("court", "四川站 · 赛场一角"),
    ],
  },
];
