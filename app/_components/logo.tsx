const M = "M118 -9Q73 -9 54.0 4.5Q35 18 31.5 39.0Q28 60 28 82V409Q28 432 32.0 452.5Q36 473 55.0 486.0Q74 499 120 499Q165 499 185.5 481.5Q206 464 206 425L189 430Q189 430 196.5 440.5Q204 451 218.5 465.0Q233 479 254.0 489.5Q275 500 302 500Q333 500 359.0 492.0Q385 484 406.5 467.5Q428 451 444 427Q455 440 474.0 457.0Q493 474 519.5 487.0Q546 500 579 500Q638 500 679.5 470.0Q721 440 742.5 383.0Q764 326 764 245V82Q764 60 760.0 39.0Q756 18 737.0 4.5Q718 -9 672 -9Q627 -9 608.0 5.0Q589 19 585.5 40.0Q582 61 582 83V246Q582 270 576.5 285.5Q571 301 560.5 309.0Q550 317 534 317Q517 317 506.5 310.0Q496 303 491.5 287.5Q487 272 487 245V82Q487 60 483.0 39.0Q479 18 460.0 4.5Q441 -9 395 -9Q350 -9 331.0 5.0Q312 19 308.5 40.0Q305 61 305 83V246Q305 270 300.0 286.0Q295 302 284.5 309.5Q274 317 257 317Q237 317 227.0 307.0Q217 297 213.5 281.0Q210 265 210 246V81Q210 59 206.0 38.0Q202 17 183.0 4.0Q164 -9 118 -9Z";
const A = "M436 -7Q391 -7 369.5 8.0Q348 23 349 42H363Q358 35 343.5 23.5Q329 12 305.0 2.5Q281 -7 246 -7Q201 -7 159.5 13.5Q118 34 85.5 70.0Q53 106 34.0 151.5Q15 197 15 247Q15 296 34.0 341.0Q53 386 86.0 421.5Q119 457 160.0 477.5Q201 498 246 498Q280 498 303.5 488.0Q327 478 341.5 466.0Q356 454 361 446H350Q349 471 370.5 485.0Q392 499 437 499Q482 499 500.5 485.5Q519 472 523.0 451.0Q527 430 527 408V83Q527 61 523.0 40.0Q519 19 500.5 6.0Q482 -7 436 -7ZM271 174Q290 174 305.5 184.0Q321 194 330.5 210.5Q340 227 340 246Q340 266 330.5 282.0Q321 298 305.0 308.0Q289 318 269 318Q249 318 232.5 308.0Q216 298 206.0 281.5Q196 265 196 245Q196 226 206.5 210.0Q217 194 234.0 184.0Q251 174 271 174Z";
const S = "M219 -18Q191 -18 156.5 -11.5Q122 -5 89.5 7.5Q57 20 36.0 37.0Q15 54 15 76Q15 86 19.5 98.5Q24 111 32.0 126.0Q40 141 52 158Q59 168 68.5 173.0Q78 178 91 178Q109 178 126.0 170.5Q143 163 160.0 153.5Q177 144 195.5 136.5Q214 129 235 129Q254 129 263.5 133.0Q273 137 273 145Q273 153 266.5 158.0Q260 163 248.5 166.5Q237 170 222.0 173.0Q207 176 190.0 180.0Q173 184 155 190Q132 197 110.0 208.5Q88 220 70.5 239.0Q53 258 42.5 285.0Q32 312 32 351Q32 403 56.0 438.0Q80 473 127.0 491.0Q174 509 243 509Q260 509 277.0 507.0Q294 505 311.5 501.0Q329 497 346.5 490.5Q364 484 382 476Q419 460 420.0 431.5Q421 403 399 372Q387 353 374.5 343.5Q362 334 349 334Q333 334 314.0 343.0Q295 352 274.0 361.0Q253 370 232 370Q220 370 211.5 367.5Q203 365 199.0 360.5Q195 356 195 350Q195 339 202.5 332.5Q210 326 222.5 322.0Q235 318 251.5 315.0Q268 312 287 309Q313 305 340.5 296.5Q368 288 391.0 272.0Q414 256 428.0 228.0Q442 200 442 155Q442 70 385.5 26.0Q329 -18 219 -18Z";
const H = "M118 -9Q73 -9 54.0 4.5Q35 18 31.5 39.0Q28 60 28 82V638Q28 661 32.0 681.5Q36 702 55.0 715.0Q74 728 119 728Q164 728 182.5 714.5Q201 701 205.0 680.5Q209 660 209 637V455Q224 469 249.5 483.5Q275 498 309 498Q373 498 424.0 464.5Q475 431 505.0 374.0Q535 317 535 245V81Q535 59 531.0 38.5Q527 18 508.5 4.5Q490 -9 444 -9Q400 -9 380.5 4.0Q361 17 357.0 38.0Q353 59 353 83V246Q353 268 345.0 283.5Q337 299 322.0 308.0Q307 317 286 317Q259 317 236.0 300.0Q213 283 209 261V81Q209 59 205.0 38.0Q201 17 182.5 4.0Q164 -9 118 -9Z";
const I = "M118 -9Q73 -9 54.0 4.5Q35 18 31.5 39.0Q28 60 28 82V408Q28 430 32.0 450.5Q36 471 55.0 484.5Q74 498 119 498Q164 498 182.5 484.5Q201 471 205.0 450.0Q209 429 209 406V81Q209 59 205.0 38.0Q201 17 182.5 4.0Q164 -9 118 -9Z";

const GLYPHS: [string, number][] = [[M, 0], [A, 781], [S, 1328], [H, 1775], [I, 2328]];

// Rice grains around the bowl rim: [cx, cy]
const RICE: [number, number][] = [[0, 0], [3.08, -11.5], [11.5, -19.92], [23, -23], [34.5, -19.92], [42.92, -11.5], [46, 0]];

/** Persimmon pin holding a bowl of rice. `letter` draws the small "m" on the bowl. */
export function Mark({ width = 44, uid, letter = false, className }: { width?: number; uid: string; letter?: boolean; className?: string }) {
  const id = `mashi-rc-${uid}`;
  return (
    <svg width={width} height={Math.round(width * 1.2)} viewBox="0 0 100 120" aria-hidden="true" className={className} style={{ display: "block" }}>
      <ellipse cx="50" cy="116" rx="14" ry="2.6" fill="#5C2D1B" opacity="0.18" />
      <path d="M50 114 C36 98 10 74 10 46 A40 40 0 0 1 90 46 C90 74 64 98 50 114 Z" fill="#E65A28" />
      <defs>
        <clipPath id={id}>
          <rect x="0" y="0" width="100" height="48.6" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path d="M28.60 48.6 A23 23 0 0 1 74.60 48.6 Z" fill="#EADFD3" />
        {RICE.map(([x, y]) => (
          <circle key={`a${x}`} cx={(28.6 + x).toFixed(2)} cy={(48.6 + y).toFixed(2)} r="6.6" fill="#EADFD3" />
        ))}
        <path d="M26.40 48.6 A22.6 22.6 0 0 1 71.60 48.6 Z" fill="#FFFFFF" />
        {RICE.map(([x, y]) => (
          <circle key={`b${x}`} cx={(26.4 + (x * 45.2) / 46).toFixed(2)} cy={(48.6 + (y * 22.6) / 23).toFixed(2)} r="6.4" fill="#FFFFFF" />
        ))}
      </g>
      <path d="M21 51 H79 C79 66 67 74 50 74 C33 74 21 66 21 51 Z" fill="#FFF6EC" />
      <rect x="42" y="72" width="16" height="5" rx="2.5" fill="#FFF6EC" />
      {letter && (
        <g transform="translate(38.12 69.0) scale(0.03)">
          <path transform="matrix(1 0 0 -1 0 0)" d={M} fill="#E65A28" />
        </g>
      )}
    </svg>
  );
}

export function Wordmark({ color = "#5C2D1B", width = 116, height = 36 }: { color?: string; width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="-40 -760 2645 820" role="img" aria-label="mashi" style={{ display: "block" }}>
      {GLYPHS.map(([d, x]) => (
        <path key={x} transform={`matrix(1 0 0 -1 ${x} 0)`} d={d} fill={color} />
      ))}
      <circle cx="2446" cy="-640" r="92" fill={color} />
    </svg>
  );
}

export function Logo({ uid, wordColor = "#5C2D1B" }: { uid: string; wordColor?: string }) {
  return (
    <div role="img" aria-label="mashi" style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Mark uid={uid} />
      <Wordmark color={wordColor} />
    </div>
  );
}

/** Full lockup: pin with the "m" bowl, wordmark, dotted route arc and a location pin as the i-dot. */
export function LogoLockup({ uid, markWidth = 54, wordWidth = 156 }: { uid: string; markWidth?: number; wordWidth?: number }) {
  const wordHeight = Math.round((wordWidth * 1160) / 2645);
  return (
    <div role="img" aria-label="mashi" style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
      <Mark uid={uid} width={markWidth} letter />
      <div style={{ paddingBottom: Math.round(wordWidth * 0.028) }}>
        <svg width={wordWidth} height={wordHeight} viewBox="-40 -1100 2645 1160" aria-hidden="true" style={{ display: "block" }}>
          <path d="M60 -600 C 300 -1060, 1900 -1160, 2290 -830" fill="none" stroke="#E65A28" strokeWidth="52" strokeLinecap="round" strokeDasharray="0 118" />
          <g transform="translate(2316.0 -841.4) scale(2.6)">
            <path fillRule="evenodd" fill="#E65A28" d="M50 114 C36 98 10 74 10 46 A40 40 0 0 1 90 46 C90 74 64 98 50 114 Z M50 28 A17 17 0 1 0 50 62 A17 17 0 1 0 50 28 Z" />
          </g>
          {GLYPHS.map(([d, x]) => (
            <path key={x} transform={`matrix(1 0 0 -1 ${x} 0)`} d={d} fill="#5C2D1B" />
          ))}
        </svg>
      </div>
    </div>
  );
}
