type Photo = { src: string; original?: string };
const print = (name: string): Photo => ({ src: "/images/album/" + name + ".webp" });
const field = (name: string): Photo => ({ ...print(name), original: "/images/field/" + name + ".webp" });
const group = (name: string): Photo => ({ ...print(name.split("/").pop()!), original: "/images/groups/" + name + ".jpg" });

// 以夜间合影为原点，按镜头顺序顺时针绕一圈。大照片各占 2×2 格。
export const portraits: (Photo & { x: number; y: number; label?: string })[] = [
  { x: -2, y: -2, src: "/images/field/flag.webp", label: "2023 · 广东站" },
  { x: 0, y: -2, ...print("fujian-2024"), original: "/images/field/fujian-2024.jpg", label: "2024 · 福建站" },
  { x: 2, y: -2, src: "/images/field/lineup.webp", label: "2025 · 广西站" },
  { x: 2, y: 0, src: "/images/field/waiting.webp", label: "2026 · 四川站场边" },
  { x: 2, y: 2, ...print("exchange") },
  { x: 0, y: 2, ...print("assembly-hall") },
  { x: -2, y: 2, ...print("leaving") },
  { x: -2, y: 0, ...print("backs") },
];

const snapshots = [
  field("repair"), field("match"), group("control/电控组"), print("audience"),
  field("cockpit"), print("infantry-pose"), field("teammates"), field("court"),
  group("operations/火锅"), field("huddle"), print("railing"), field("drive"),
  field("check"), print("festival"), field("pilot"), group("mechanical/机械组"),
  print("blue-engineer"), field("grid"), field("laptop"), print("preparing"),
  field("together"), group("control/电控组1"), field("duel"), print("sentry-pose"),
  field("team"), field("seats"), print("tuning"), field("wiring"),
  field("celebration"), field("assembly"), print("midfield"), field("coordination"),
  field("launch"), print("two-flags"), field("entry"), group("algorithm/算法组"),
  field("last"), print("venue"), field("sideline"), group("hardware/硬件组"),
  field("arm"), group("mechanical/平步装配"), print("hero-lane"), field("pit"),
  print("start-zone"), field("test"), field("connect"), group("operations/团队活动"),
  field("camera"), print("chase"), group("mechanical/机械组1"), field("bench"),
  print("hero-pose"), field("sentry"), group("operations/CCTV采访"), print("red-side"),
  field("deploy"), group("hardware/电路接线"), field("code"), group("control/操作手"),
  print("charging"), print("armor"), print("crossfire"), print("corner"),
];

export function albumLayout(portrait: boolean) {
  const cols = portrait ? 6 : 10;
  const rows = portrait ? 16 : 10;
  const tiles = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col + .5 - cols / 2;
      const y = row + .5 - rows / 2;
      // 中央 6×6 留给八张近景与夜间合影。
      if (Math.abs(x) < 3 && Math.abs(y) < 3) continue;
      tiles.push({ x, y, ...snapshots[tiles.length] });
    }
  }
  return { cols, rows, tiles };
}
