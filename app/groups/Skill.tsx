import type { GROUP_DETAILS } from "../../lib/groups";

type SkillName = (typeof GROUP_DETAILS)[number]["skills"][number];

// 两层线稿共用 40 × 40 画布，强调色随组别主题变化。
export const tools: Record<SkillName, {
  purpose: string;
  example: string;
  photo: { src: string; alt: string; focus: string };
  outline: string;
  accent: string;
}> = {
  SolidWorks: {
    purpose: "零件建模与装配",
    example: "在装配模型里转动夹爪，检查连杆是否碰到电机。",
    photo: { src: "/images/field/assembly.webp", alt: "队员在工作台旁检查云台的传动结构", focus: "52% 46%" },
    outline: "M4 12 20 3l16 9v17l-16 9-16-9zM4 12l16 9 16-9M20 21v17",
    accent: "m12 16.5 16-9m-8 14 8-4.5v9l-8 4.5z",
  },
  CAD: {
    purpose: "绘制工程图纸",
    example: "标出轴承座的孔径和公差，方便加工与装配。",
    photo: { src: "/images/groups/mechanical/平步装配.jpg", alt: "三名队员在场边装配步兵机器人", focus: "52% 44%" },
    outline: "M5 4v31h31L5 4Zm6 14 11 11H11ZM5 14h3M5 20h3M5 26h3",
    accent: "M18 22l2-7L32 3l5 5-12 12-7 2Zm11-16 5 5",
  },
  "3D 打印": {
    purpose: "快速制作样件",
    example: "打印相机支架，装车确认视野和走线空间。",
    photo: { src: "/images/groups/mechanical/机械组1.jpg", alt: "队员俯身检查机器人顶部的安装位置", focus: "52% 43%" },
    outline: "M3 36h34M6 36V5h28v31M6 12h9m10 0h9M15 8h10v7l-5 5-5-5z",
    accent: "M20 20v3m-8 4h16m-18 4h20",
  },
  机械加工: {
    purpose: "把图纸做成零件",
    example: "加工底盘连接板，按图纸核对孔距。",
    photo: { src: "/images/field/repair.webp", alt: "两名队员在场边共同检修机器人", focus: "50% 47%" },
    outline: "M10 4h20v8l-5 5H15l-5-5zM5 36v-9h8v4h14v-4h8v9z",
    accent: "M17 17v9l3 2 3-2v-9m-6 5 6-3m-6 7 6-3m-12 1-4-4m22 4 4-4",
  },
  "C / C++": {
    purpose: "编写控制程序",
    example: "读取编码器反馈，让车轮保持目标转速。",
    photo: { src: "/images/field/last.webp", alt: "队员围着三号步兵检查底盘", focus: "50% 50%" },
    outline: "m12 11-9 9 9 9m16-18 9 9-9 9",
    accent: "M24 5 16 35",
  },
  STM32: {
    purpose: "控制电机与传感器",
    example: "配置定时器和接口，按周期接收电机反馈。",
    photo: { src: "/images/groups/hardware/硬件组.jpg", alt: "队员在工程机器人旁检查线缆和接口", focus: "52% 48%" },
    outline: "M8 8h24v24H8zM13 4v4m7-4v4m7-4v4M13 32v4m7-4v4m7-4v4M4 13h4m-4 7h4m-4 7h4m24-14h4m-4 7h4m-4 7h4",
    accent: "M14 14h12v12H14zm4 4h1",
  },
  "VS Code": {
    purpose: "编辑与调试代码",
    example: "从运行日志里找出底盘失去响应的时刻。",
    photo: { src: "/images/field/laptop.webp", alt: "队员围在笔记本电脑旁讨论调试结果", focus: "52% 46%" },
    outline: "M3 6h34v28H3zm0 7h34M8 9.5h1m4 0h1M12 13v21",
    accent: "m18 19 4 4-4 4m7 0h6",
  },
  "Keil 5": {
    purpose: "编译与烧录固件",
    example: "烧录固件，设置断点，检查指令执行到哪一步。",
    photo: { src: "/images/field/test.webp", alt: "两名队员在机器人旁用笔记本联调", focus: "48% 47%" },
    outline: "M5 6h9m12 0h9v28H5V6m0 22h30m-24 3h1",
    accent: "M20 3v18m-7-7 7 7 7-7",
  },
  "KiCad / Altium": {
    purpose: "原理图与布线设计",
    example: "为传感器接口布线，留出插拔空间。",
    photo: { src: "/images/groups/hardware/电路接线.jpg", alt: "实验台上的电路板、连接线和测量仪器", focus: "54% 60%" },
    outline: "M4 4h32v32H4zM9 9h7v7H9zm15 15h7v7h-7z",
    accent: "M16 12h6l5 5v7m-15-8v6l5 5h7M27 10h3m-20 20h3",
  },
  嘉立创: {
    purpose: "电路板打样",
    example: "打样前核对封装、焊盘和生产文件。",
    photo: { src: "/images/field/bench.webp", alt: "队员一起检查手中的零部件", focus: "52% 44%" },
    outline: "m3 13 17-9 17 9-17 9zM3 27l17 9 17-9",
    accent: "m3 20 17 9 17-9M13 13l7-4 7 4-7 4z",
  },
  MATLAB: {
    purpose: "计算与分析数据",
    example: "对比两组电压曲线，找出负载变化时的压降。",
    photo: { src: "/images/groups/hardware/硬件组仪器.jpg", alt: "工作台上用于测量波形的示波器", focus: "52% 43%" },
    outline: "M5 5v29h31M13 31v3m8-3v3m8-3v3M5 9h3m-3 8h3m-3 8h3",
    accent: "M6 25c6 0 7-16 13-16s6 16 10 16 4-8 8-8",
  },
  Multisim: {
    purpose: "模拟电路响应",
    example: "改变输入信号，观察滤波前后的波形。",
    photo: { src: "/images/field/connect.webp", alt: "两名队员在工作台旁检查车内接线", focus: "53% 54%" },
    outline: "M3 5h34v26H3zm11 31h12m-6-5v5",
    accent: "M7 19h5l4-9 6 16 4-10 3 3h4",
  },
  "Python/C++": {
    purpose: "开发与验证算法",
    example: "用 Python 验证思路，再用 C++ 测量每帧耗时。",
    photo: { src: "/images/field/code.webp", alt: "队员在实车旁查看算法代码", focus: "51% 52%" },
    outline: "m13 8-7 0v9l-3 3 3 3v9h7m14-24h7v9l3 3-3 3v9h-7",
    accent: "M24 8 16 32",
  },
  ROS2: {
    purpose: "连接机器人各模块",
    example: "记录相机和里程计数据，回放赛场上的一段路。",
    photo: { src: "/images/field/huddle.webp", alt: "队员在场边围绕电脑交流", focus: "54% 45%" },
    outline: "M15 3h10v10H15zM3 27h10v10H3zm24 0h10v10H27z",
    accent: "M20 13v7m-12 7v-7h24v7",
  },
  Navigation2: {
    purpose: "规划移动路径",
    example: "在地图上添加障碍，验证新的绕行路线。",
    photo: { src: "/images/field/check.webp", alt: "队员在测试场地布置机器人", focus: "50% 52%" },
    outline: "M10 32h15a5 5 0 0 0 0-10H12a6 6 0 0 1 0-12h6M4 29h6v6H4z",
    accent: "m22 10 15-7-6 16-2-7z",
  },
  OpenCV: {
    purpose: "图像处理与识别",
    example: "提取不同光照下的目标轮廓，查找漏检原因。",
    photo: { src: "/images/field/deploy.webp", alt: "场边的队员通过笔记本查看识别画面", focus: "56% 51%" },
    outline: "M4 13V5h9m14 0h9v8m0 14v8h-9m-14 0H4v-8M8 20Q20 4 32 20 20 36 8 20Z",
    accent: "M24 20a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
  },
  "PR 视频剪辑": {
    purpose: "剪辑赛事影像",
    example: "对齐操作手视角和场边镜头，剪出比赛回顾。",
    photo: { src: "/images/field/camera.webp", alt: "比赛现场的摄影机和备场队员", focus: "48% 48%" },
    outline: "M3 6h34v28H3zM3 12h34M3 28h34M10 6v6m10-6v6m10-6v6M10 28v6m10-6v6m10-6v6",
    accent: "m17 16 7 4-7 4z",
  },
  "LR 图片精修": {
    purpose: "调色与修片",
    example: "校正场馆灯光带来的偏色，统一组图色调。",
    photo: { src: "/images/groups/operations/CCTV采访.jpg", alt: "队员在电脑上调整现场合影的色彩", focus: "49% 45%" },
    outline: "M3 6h34v28H3zM3 30l11-12 8 8 6-6 9 10",
    accent: "M28 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
  },
  飞书团队管理: {
    purpose: "分工与进度跟踪",
    example: "同步赛程、人员和设备清单，及时通知检录变动。",
    photo: { src: "/images/field/coordination.webp", alt: "队员在观众席旁沟通赛事安排", focus: "55% 46%" },
    outline: "M5 6h30v29H5zM5 14h30M13 3v6m14-6v6",
    accent: "m13 24 5 5 10-10",
  },
  社交媒体运营: {
    purpose: "策划与发布内容",
    example: "采访队员，把比赛幕后的故事写进赛报。",
    photo: { src: "/images/field/celebration.webp", alt: "队员在场边记录比赛结束后的瞬间", focus: "55% 49%" },
    outline: "M4 14h10L30 5v25l-16-8H4zM14 14v8M8 22l3 13h6l-3-13",
    accent: "M34 17h4m-4-6 3-3m-3 15 3 3",
  },
};

export function Skill({ name, open, onToggle }: { name: SkillName; open: boolean; onToggle: () => void }) {
  const { purpose, example, outline, accent } = tools[name];
  return <li data-open={open}>
    <button type="button" aria-expanded={open} onClick={onToggle}>
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={outline} />
        <path d={accent} stroke="var(--unit-accent)" />
      </svg>
      <b>{name}</b><span>{purpose}</span><i aria-hidden="true" />
    </button>
    <div aria-hidden={!open}><p>{example}</p></div>
  </li>;
}
