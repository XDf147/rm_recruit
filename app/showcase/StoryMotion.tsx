import Image from "next/image";
import styles from "./StoryMotion.module.css";

// 五颗星在“新生”亮起。“传承”里留下两束光，沿着它们画出整只北极熊。
const lights = [[149, 146], [230, 112], [311, 147], [404, 100], [492, 131]];
const outline = [
  [404, 100], [453, 63], [520, 78], [534, 59], [553, 57], [564, 76],
  [603, 85], [624, 105], [671, 121], [660, 146], [609, 158], [561, 151],
  [511, 194], [489, 242], [494, 297], [527, 312], [521, 328], [454, 327],
  [436, 277], [396, 214], [352, 220], [265, 215], [220, 259], [196, 296],
  [212, 311], [210, 325], [148, 325], [140, 300], [159, 236], [140, 209],
  [120, 245], [81, 280], [97, 304], [50, 305], [41, 276], [75, 206],
  [77, 144], [59, 126], [79, 114], [117, 75], [183, 59], [275, 69],
  [351, 48], [399, 53], [453, 63],
];

export function Constellation({ relay = false }: { relay?: boolean }) {
  return (
    <svg viewBox={relay ? "0 0 720 358" : "103 53 435 140"} aria-hidden="true"
      className={styles.stars} data-relay={relay}>
      <defs>
        <radialGradient id="bear-halo">
          <stop stopColor="white" />
          <stop offset=".08" stopColor="#c7f4ff" stopOpacity=".98" />
          <stop offset=".31" stopColor="#5acfff" stopOpacity=".44" />
          <stop offset="1" stopColor="#32a4ff" stopOpacity="0" />
        </radialGradient>
        <g id="bear-star">
          <circle r="36" fill="url(#bear-halo)" />
          <path d="M0 -23 2 -2 29 0 2 2 0 23 -2 2 -29 0 -2 -2Z" />
          <circle r="4" />
        </g>
      </defs>
      {relay && <>
        <polygon className={styles.ice} points={outline.slice(1).join(" ")} />
        <g className={styles.map}>
          <polyline pathLength="1" points={outline.join(" ")} />
          <path pathLength="1" d="M230 112 183 59 149 146 77 144 140 209 149 146 117 75 M140 209 230 112 265 215 311 147 352 220 404 100 396 214 492 131 511 194 436 277 489 242 M159 236 265 215 196 296 148 325 M75 206 120 245 M454 327 494 297" />
          <path pathLength="1" d="M404 100 351 48 311 147 275 69 230 112 M492 131 453 63 561 151 520 78 564 76 589 113 609 158 M561 151 589 113 624 105 M589 113 660 146M352 220 326 273 331 306 382 306 368 289 396 214 M149 146 183 190 265 215 M311 147 396 214" />
        </g>
        <g className={styles.pins}>
          {outline.slice(1).map(([x, y], i) => <use href="#bear-star" key={i}
            transform={`translate(${x} ${y}) scale(${i % 5 === 0 ? .66 : .36})`} />)}
          <use href="#bear-star" transform="translate(589 113) scale(.65)" />
        </g>
      </>}
      <polyline pathLength="1" className={styles.thread} points={lights.join(" ")} />
      {lights.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <use href="#bear-star" className={styles.light} data-stays={i === 1 || i === 3}
            style={{ animationDelay: (relay ? 1.75 : .45 + i * .55) + "s" }} />
        </g>
      ))}
    </svg>
  );
}

// 标记与照片共用取景和变焦，以原图 3:2 比例上的装甲板为锚点。
export function VisionFrame({ src }: { src: string }) {
  return <div className={styles.optics}>
    <div className={styles.field}>
      <Image src={src} fill unoptimized loading="eager" alt="" />
      <svg viewBox="0 0 1290 860" aria-hidden="true">
        <defs>
          <linearGradient id="scan" x2="0" y2="1">
            <stop stopColor="#54ecff" stopOpacity="0" />
            <stop offset="1" stopColor="#54ecff" stopOpacity=".28" />
          </linearGradient>
        </defs>
        <g className={styles.scan}>
          <path fill="url(#scan)" d="M0 0H1290V115H0Z" />
          <path stroke="#99f9ff" d="M0 115H1290" />
        </g>
        <g className={styles.track} fill="none" stroke="#8af8ff" strokeWidth="2">
          <path d="M850 230v-80h80m230 0h80v80m0 195v80h-80m-230 0h-80v-80" />
          <g className={styles.lock}>
            <path d="M905 379 1029 388 1021 474 894 464Z M1064 375 1171 347 1185 433 1077 461Z" />
            <circle cx="962" cy="425" r="5" fill="white" />
            <path strokeDasharray="4,8" d="M962 380v-76h164v45" />
          </g>
        </g>
      </svg>
    </div>
  </div>;
}
