// RoboMaster 机甲大师官方回放。对阵顺序与直播标题一致。
function match(game: number, red: string, blue: string, duration: string, bvid: string) {
  return { game, title: red + " vs " + blue, duration, bvid, poster: "/images/films/rmul/" + bvid + ".webp" };
}

export const tournaments = [
  { year: 2026, station: "四川站", matches: [
    match(4, "成都信息工程大学", "北极熊", "09:29", "BV1nD9MBfEBN"),
    match(28, "西北农林科技大学", "北极熊", "11:42", "BV1v5DMBkES1"),
    match(44, "北极熊", "陕西科技大学", "11:12", "BV1zuDgB9Ed2"),
  ] },
  { year: 2025, station: "广西站", matches: [
    match(23, "北部湾大学", "北极熊", "14:06", "BV1mtXkYuE1R"),
    match(38, "北极熊", "五邑大学", "07:06", "BV1rCXHYBE4M"),
  ] },
  { year: 2024, station: "福建站", matches: [
    match(6, "闽江学院", "北极熊", "10:58", "BV1ZJ4m1V7T1"),
    match(14, "香港中文大学（深圳）", "北极熊", "08:36", "BV1N1421Z7An"),
    match(40, "浙江师范大学", "北极熊", "06:00", "BV1mp421Q7pX"),
  ] },
  { year: 2023, station: "广东站", matches: [
    match(6, "北极熊", "佛山科学技术学院", "15:32", "BV1VT411H7wf"),
    match(19, "仲恺农业工程学院", "北极熊", "21:35", "BV14k4y1J7xW"),
  ] },
];
