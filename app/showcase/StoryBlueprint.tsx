import styles from "./StoryBlueprint.module.css";

function lines(...strokes: string[]) {
  return strokes.map(d => <path key={d} d={d} pathLength={1} />);
}

function Wheel({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path className={styles.face} pathLength={1} d="M-14-46A46 46 0 0 0-14 46H0A46 46 0 1 0 0-46Z" />
      {[46, 34, 22, 10, 4].map(r => <circle key={r} r={r} pathLength={1} />)}
      <g className={styles.detail}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} pathLength={1}
            d="M-9-42Q0-49 9-42L6-37Q0-40-9-37ZM-4-30L-1-26H5L3-30ZM0-15v-2" />
        ))}
      </g>
    </g>
  );
}

function Plate({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path className={styles.face} pathLength={1} d="M0 9 9 0H139L148 9V74L138 84H10L0 74Z" />
      {lines("M4 16 14 6H134L144 16M4 69 13 78H135L144 69", "M34 11V73M114 11V73")}
      <g className={styles.detail}>
        {lines("M12 22V63M136 22V63", "M44 10h4m52 0h4M44 74h4m52 0h4")}
      </g>
      <path className={styles.number} pathLength={1}
        d="M54 22Q63 14 76 14C99 14 100 35 86 40C103 45 98 70 75 70Q61 70 53 62L59 54C74 68 94 54 81 46L68 45V36C96 38 82 14 60 29Z" />
    </g>
  );
}

function Chassis() {
  return (
    <>
      <g className={styles.axles}>
        {lines("M159 312 367 394 612 328 417 252Z", "M178 288 369 363 600 303M180 301 368 377 601 315")}
        <Wheel transform="translate(161 322) matrix(.73 .28 0 1 0 0)" />
        <Wheel transform="translate(610 336) matrix(.69 -.20 0 1 0 0)" />
        <Wheel transform="translate(362 408) matrix(.86 -.07 0 1 0 0)" />
      </g>
      <g className={styles.frame}>
        <path className={styles.face} pathLength={1}
          d="M115 223 141 204 396 138 446 140 643 216 666 241 664 315 638 330 403 394 333 391 131 313 115 294Z" />
        {lines(
          "M115 223 139 241 331 315 404 319 643 255 666 241",
          "M115 233 139 251 330 326 405 330 644 266 665 251",
          "M115 284 139 303 332 377 404 381 640 317 665 303",
          "M115 295 139 314 332 389 404 393 640 329 665 315",
          "M139 241V304M330 315V377M404 319V381M643 255V318",
          "M159 229 334 296 399 299 621 239 611 225 443 159 392 158Z",
          "M297 274 317 256 418 258 474 278M178 219 250 218 301 183M492 197 553 211 563 245"
        )}
        <g className={styles.detail}>
          {lines(
            "M153 252V306M160 259V309M321 324V370M591 283V327M598 281V325M651 266V302",
            "M348 333H389L395 340V367L389 373H348L341 367V340Z",
            "M144 214 200 200M218 196 300 174M164 241 250 274M496 287 599 260",
            "M158 212 174 218M168 209 184 215M178 206 194 212M188 203 204 209"
          )}
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} transform={`translate(${i * 7} 0)`} d="M348 342l8 22M607 286v25" pathLength={1} />
          ))}
        </g>
        <Plate transform="translate(171 249) matrix(.94 .36 0 .95 0 0)" />
        <Plate transform="translate(420 316) matrix(1.06 -.286 0 1 0 0)" />
      </g>
    </>
  );
}

function Turret() {
  return (
    <g className={styles.turret}>
      <ellipse className={styles.face} cx="379" cy="224" rx="113" ry="33" pathLength={1} />
      {lines("M266 224V212C266 168 492 168 492 212V224", "M266 212C266 256 492 256 492 212")}
      <ellipse cx="379" cy="211" rx="96" ry="24" pathLength={1} />
      {lines(
        "M316 203V148L334 123 406 148 447 181V212L393 230Z",
        "M316 203 381 222 393 230V174M447 212 406 171 407 221",
        "M270 188C213 174 197 83 263 91M276 185C226 164 204 93 262 99",
        "M260 112C238 116 257 191 324 195M259 119Q248 149 286 176"
      )}
      <path className={styles.face} pathLength={1} d="M248 74 345 48 493 102 495 153 403 181 248 124Z" />
      {lines(
        "M248 74 404 129 493 102M404 129 403 181",
        "M254 83 394 133 394 169 254 118ZM312 106V139",
        "M275 83 271 68 341 50 380 63 378 73",
        "M314 94 383 74 441 96 372 115ZM330 93 382 80 424 95",
        "M410 135 484 113 484 146 411 168Z"
      )}
      <g className={styles.detail}>
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} transform={`translate(${i * 9} ${i * 3.2})`} d="M324 118l5 21" pathLength={1} />
        ))}
        {lines("M264 94 299 106M264 101 299 113M264 108 299 120", "M320 158 341 165M321 165 341 172M321 172 341 179")}
      </g>
      <circle className={styles.face} cx="366" cy="162" r="27" pathLength={1} />
      {[20, 12, 5].map(r => <circle key={r} cx="366" cy="162" r={r} pathLength={1} />)}
      <g className={styles.barrel} transform="translate(452 139) rotate(17)">
        <path className={styles.face} pathLength={1} d="M0-21A10 21 0 0 0 0 21H58L65 14H163V-14H65L58-21Z" />
        {lines("M8-21A10 21 0 0 0 8 21M47-21A10 21 0 0 0 47 21M58-21A10 21 0 0 0 58 21", "M65-14Q55 0 65 14M75-8H149M75 9H149")}
        <path className={styles.face} pathLength={1} d="M153-18Q135 0 153 18H182V-18Z" />
        {[10, 6].map(r => <ellipse key={r} cx="182" rx={r} ry={r + 8} pathLength={1} />)}
      </g>
    </g>
  );
}

export function StoryBlueprint() {
  const drawing = <><Chassis /><Turret /></>;
  return (
    <svg className={styles.blueprint} viewBox="0 0 800 500" width="100%" height="100%"
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className={styles.guides}>
        <path d="M77 210 432 119 706 223M90 349 367 456 703 364M378 19V478M88 293 682 134" />
        <ellipse cx="379" cy="221" rx="315" ry="97" />
        <path d="M44 224H202M115 154V352M665 191V377M610 196H741" />
      </g>
      <g className={styles.ghost}>{drawing}</g>
      <g className={styles.ink}>{drawing}</g>
      <g className={styles.power}>
        <path d="M193 279v33M287 315v33M445 332v39M552 303v39" />
        <path strokeWidth="3" d="M332 391 404 395 535 359M170 327 307 380" />
      </g>
    </svg>
  );
}
