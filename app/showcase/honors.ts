type Grade = "一等奖" | "二等奖" | "三等奖" | "优秀奖";
export type Award = readonly [event: string, grade: Grade];
type RecordGroup = { announcement: number; awards: readonly Award[] };
type SeasonHonors = {
  year: number;
  station: string;
  image: string;
  alt: string;
  focus: string;
  stationResults: RecordGroup;
  robotResults: RecordGroup;
  feature: "stationResults" | "robotResults";
  schoolReport?: string;
};

// 主奖项按分站评选。机器人单项奖另行公布，两类成绩各自链接到组委会原始名单。
// 每组首项用于该赛季的重点展示，十六强是同一项比赛的名次，不重复计奖。
export const honors: readonly SeasonHonors[] = [
  {
    year: 2026, station: "四川站", feature: "robotResults",
    image: "/images/field/wiring.webp", alt: "四川站场上的一号英雄机器人", focus: "53% 44%",
    stationResults: {
      announcement: 1913,
      awards: [["3V3 对抗赛", "三等奖"], ["步兵对抗赛", "三等奖"], ["工程挑战赛", "优秀奖"]],
    },
    robotResults: {
      announcement: 1916,
      awards: [
        ["3V3 · 英雄机器人", "一等奖"], ["3V3 · 步兵机器人", "三等奖"], ["3V3 · 哨兵机器人", "三等奖"],
        ["步兵对抗赛", "三等奖"], ["工程挑战赛", "优秀奖"],
      ],
    },
  },
  {
    year: 2025, station: "广西站", feature: "stationResults",
    image: "/images/field/celebration.webp", alt: "广西站场边欢呼的队员", focus: "56% 45%",
    stationResults: {
      announcement: 1830,
      awards: [["3V3 对抗赛", "二等奖"], ["步兵对抗赛", "三等奖"]],
    },
    robotResults: {
      announcement: 1842,
      awards: [
        ["3V3 · 步兵机器人", "三等奖"], ["3V3 · 英雄机器人", "三等奖"], ["3V3 · 哨兵机器人", "三等奖"],
        ["步兵对抗赛", "三等奖"], ["工程挑战赛", "优秀奖"],
      ],
    },
  },
  {
    year: 2024, station: "福建站", feature: "stationResults",
    image: "/images/field/last.webp", alt: "福建站开赛前，队员检查步兵机器人", focus: "51% 48%",
    stationResults: {
      announcement: 1711,
      awards: [["3V3 对抗赛 · 十六强", "二等奖"], ["步兵对抗赛", "三等奖"]],
    },
    robotResults: {
      announcement: 1716,
      awards: [
        ["3V3 · 步兵机器人", "二等奖"], ["3V3 · 英雄机器人", "三等奖"],
        ["3V3 · 哨兵机器人", "三等奖"], ["步兵对抗赛", "三等奖"],
      ],
    },
    schoolReport: "https://www.smbu.edu.cn/info/4631/110621.htm",
  },
  {
    year: 2023, station: "广东站", feature: "robotResults",
    image: "/images/field/team.webp", alt: "广东站参赛队员与机器人合影", focus: "49% 46%",
    stationResults: {
      announcement: 1596,
      awards: [["3V3 对抗赛", "三等奖"], ["步兵对抗赛", "三等奖"]],
    },
    robotResults: {
      announcement: 1612,
      awards: [["3V3 · 步兵机器人", "一等奖"], ["3V3 · 英雄机器人", "三等奖"], ["步兵对抗赛", "三等奖"]],
    },
  },
];
