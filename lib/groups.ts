export const GROUP_NAMES = ["机械组", "电控组", "硬件组", "算法组", "运营组"] as const;
export const APPLICATION_GROUPS = [...GROUP_NAMES, "不确定"] as const;

export const groupCovers = {
  mechanical: "/images/groups/mechanical/赛场车图.jpg",
  control: "/images/groups/control/赛场电控组.jpg",
  hardware: "/images/groups/hardware/硬件组仪器.jpg",
  algorithm: "/images/groups/algorithm/赛场算法组.jpg",
  operations: "/images/groups/operations/赛场.jpg",
} as const;

export const GROUP_DETAILS = [
  {
    name: "机械组",
    code: "ME",
    slug: "mechanical",
    role: "承载与运动",
    studio: "STRUCTURE SHOP",
    description: "负责机器人结构、传动与机构设计，从建模、仿真一路做到加工装配和赛场维护。",
    work: [
      { label: "机构设计", text: "工程车的夹爪伸到最远，还能稳稳抓住矿石吗？在三维模型里调整连杆长度，再把方案装上实车。" },
      { label: "装配调试", text: "把电机、轮组和传动件装进有限的底盘空间。和队友一起拆装、试跑，找出卡住的那颗螺丝。" },
      { label: "赛场维护", text: "一局结束，留给维修的时间很短。检查紧固件、替换受损零件，让下一次上场更有把握。" },
    ],
    skills: ["SolidWorks", "CAD", "3D 打印", "机械加工"],
    fit: "喜欢动手、空间想象力强，愿意在图纸与车间之间反复验证。",
    media: [
      { src: "/images/field/arm.webp", alt: "工程机器人在场地中展开夹爪", focus: "50% 43%" },
      { src: "/images/field/assembly.webp", alt: "队员在英雄机器人旁检查云台和传动结构", focus: "44% 43%" },
      { src: "/images/field/repair.webp", alt: "两名队员在场边共同检修机器人", focus: "52% 53%" },
    ],
  },
  {
    name: "电控组",
    code: "EC",
    slug: "control",
    role: "控制与通信",
    studio: "CONTROL LAB",
    description: "负责嵌入式软件、运动控制和整车通信，让每个执行器精准、稳定地响应。",
    work: [
      { label: "嵌入式开发", text: "把控制程序写进 STM32，让传感器读数和电机指令按时传递。一次延迟，就可能让云台跟不上操作。" },
      { label: "底盘控制", text: "推一次摇杆，步兵要跟手地加速，也要在松手时停稳。用电机反馈调整控制参数，试出合适的手感。" },
      { label: "整车联调", text: "操作手感到转向慢了一拍。把遥控输入、总线消息和电机反馈放在一起看，找到延迟出现的位置。" },
    ],
    skills: ["C / C++", "STM32", "VS Code", "Keil 5"],
    fit: "享受定位问题，对软硬件联调、控制和系统稳定性有兴趣。",
    media: [
      { src: "/images/field/pit.webp", alt: "队员在机器人旁用笔记本电脑联调", focus: "46% 55%" },
      { src: "/images/field/drive.webp", alt: "蓝方三号步兵在场地上移动", focus: "49% 48%" },
      { src: "/images/field/grid.webp", alt: "队员在赛前检查蓝方三号步兵", focus: "43% 52%" },
    ],
  },
  {
    name: "硬件组",
    code: "HW",
    slug: "hardware",
    role: "电路与供能",
    studio: "CIRCUIT BENCH",
    description: "负责机器人电路、供电和 PCB 设计，为高强度比赛打造可靠的硬件基础。",
    work: [
      { label: "供电设计", text: "电机同时起转，主控还能稳定工作吗？用示波器捕捉电压波动，找出供电回路里最薄弱的地方。" },
      { label: "电路与布线", text: "一块电路板要接上电源、传感器和控制器。画原理图、布板，也要给车里的每个接头留出空间。" },
      { label: "焊接排障", text: "把样板焊好，逐路上电测试。遇到偶发断连，沿着信号路径检查接头、焊点和波形。" },
    ],
    skills: ["KiCad / Altium", "嘉立创", "MATLAB", "Multisim"],
    fit: "对电路细节敏感，愿意使用仪器测量、排障并持续改版。",
    media: [
      { src: "/images/groups/hardware/硬件组仪器.jpg", alt: "工作台上的示波器、电源与待测电路", focus: "52% 50%" },
      { src: "/images/field/sentry.webp", alt: "工程机器人内部的电机、线缆与连接器", focus: "48% 58%" },
      { src: "/images/field/connect.webp", alt: "两名队员协作检查车内接线", focus: "52% 55%" },
    ],
  },
  {
    name: "算法组",
    code: "AI",
    slug: "algorithm",
    role: "感知与决策",
    studio: "VISION STACK",
    description: "负责机器人视觉感知、目标识别、定位预测与算法部署，让决策在真实赛场稳定运行。",
    work: [
      { label: "模型部署", text: "让电脑上跑通的模型跟上实车的速度。回看相机画面、检查推理耗时，再把改动带回场地验证。" },
      { label: "视觉跟踪", text: "装甲板在画面里一闪而过。让程序连续识别它，把噪声和真实运动分开，预测下一帧的位置。" },
      { label: "自主导航", text: "哨兵前方的路被挡住了，下一步往哪走？从赛场地图定位，再根据身边的障碍实时调整路线。" },
    ],
    skills: ["Python/C++", "ROS2", "Navigation2", "OpenCV"],
    fit: "喜欢用数学与代码拆解问题，愿意面对噪声、延迟和算力约束反复调试。",
    media: [
      { src: "/images/field/deploy.webp", alt: "队员在场边通过笔记本检查程序", focus: "59% 46%" },
      { src: "/images/field/duel.webp", alt: "红蓝双方机器人在场地相遇", focus: "55% 54%" },
      { src: "/images/field/launch.webp", alt: "赛场上的红方哨兵与其他机器人", focus: "68% 47%" },
    ],
  },
  {
    name: "运营组",
    code: "OP",
    slug: "operations",
    role: "内容与协作",
    studio: "TEAM DESK",
    description: "负责赛事支持、内容传播、资源协调和团队文化，让工程成员能专注于赛场。",
    work: [
      { label: "赛事统筹", text: "检录、备场、上场，队员和设备要在同一时刻到位。把赛程拆成任务，随时跟进现场变化。" },
      { label: "影像记录", text: "从赛前的最后一次检查到赢下比赛的那一秒，挑选照片、剪辑视频，把镜头背后的故事讲给大家。" },
      { label: "活动策划", text: "把机器人带到同学身边。联系场地和合作伙伴，设计体验环节，让第一次接触比赛的人也能上手。" },
    ],
    skills: ["PR 视频剪辑", "LR 图片精修", "飞书团队管理", "社交媒体运营"],
    fit: "沟通主动、执行可靠，能把复杂事项拆成清楚的计划并推动落地。",
    media: [
      { src: "/images/field/coordination.webp", alt: "队员在观众席边沟通场上情况", focus: "58% 43%" },
      { src: "/images/field/camera.webp", alt: "场边的摄影机与正在准备机器人的队员", focus: "45% 50%" },
      { src: "/images/field/campus.webp", alt: "校园活动中同学们围观机器人展示", focus: "55% 49%" },
    ],
  },
] as const;
