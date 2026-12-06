import { css, HAHMLET } from "@/lib/css";
import { LogoLockup } from "./logo";

/* Example image of the Mashi app home screen (not the live app). */

const TILES = [
  { id: "hongdae", en: "Hongdae", ko: "홍대", bg: "#FCE3EC" },
  { id: "myeongdong", en: "Myeongdong", ko: "명동", bg: "#FFF0C7" },
  { id: "itaewon", en: "Itaewon", ko: "이태원", bg: "#D4F0DF" },
  { id: "namdaemun", en: "Namdaemun", ko: "남대문", bg: "#E7E4F8" },
];

export function PhoneMockup() {
  return (
    <figure style={css("margin: 0; zoom: 0.72; flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 14px")}>
      <div
        role="img"
        aria-label="Example image of the Mashi app home screen: Discover hidden gems in Seoul, a Near me quick start button for Itaewon, four area tiles and buttons for Tourist Centers and the blog."
        style={css("position: relative; width: 320px; max-width: 100%; border-radius: 48px; background: #1B2F57; padding: 10px; box-shadow: 0 40px 80px rgba(20,40,80,0.45), inset 0 0 0 2px #3C63A0")}
      >
        <div aria-hidden="true" style={css("position: absolute; top: 18px; left: 50%; transform: translateX(-50%); width: 86px; height: 22px; border-radius: 999px; background: #1B2F57; z-index: 2")} />
        <div aria-hidden="true" style={css("position: relative; overflow: hidden; border-radius: 38px; background: #FFFFFF; height: 640px; display: flex; flex-direction: column; color: #222222")}>
          {/* top area */}
          <div style={css("padding: 48px 18px 18px; background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
            <div style={css("display: flex; align-items: center; justify-content: space-between")}>
              <LogoLockup uid="phone" markWidth={26} wordWidth={78} />
              <span style={css("font-size: 11.5px; color: #454545; background: #F1ECE6; border-radius: 999px; padding: 5px 13px")}>Sign in</span>
            </div>
            <div style={css(`margin-top: 18px; ${HAHMLET} font-size: 29px; line-height: 1.02; letter-spacing: -0.5px; color: #24457A`)}>
              Discover<br />
              <span style={css("color: #E65A28")}>Hidden Gems</span><br />
              in Seoul
            </div>
            <div style={css("margin-top: 8px; font-size: 11.5px; color: #5C2D1B")}>Mashi: Food you can trust in Seoul</div>

            <div style={css("margin-top: 14px; display: flex; align-items: center; gap: 12px; background: #E65A28; color: #FFFFFF; border-radius: 18px; padding: 12px 14px; box-shadow: 0 10px 20px rgba(230,90,40,0.28)")}>
              <span style={css("width: 34px; height: 34px; border-radius: 10px; background: #C94F24; display: inline-flex; align-items: center; justify-content: center; flex: none")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M3 11 21 3l-8 18-2-8z" /></svg>
              </span>
              <span style={css("flex: 1; min-width: 0")}>
                <span style={css("display: block; font-size: 9.5px; letter-spacing: 0.8px; opacity: 0.85")}>QUICK START</span>
                <span style={css("display: block; font-size: 14.5px; font-weight: 700")}>Near me: Itaewon</span>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4M20 20v-4h-4" /></svg>
            </div>
          </div>

          {/* area tiles */}
          <div style={css("padding: 0 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px")}>
            {TILES.map((a) => (
              <div key={a.id} style={css(`position: relative; background: ${a.bg}; border-radius: 18px; padding: 10px 10px 9px; text-align: center; box-shadow: 0 6px 14px rgba(36,69,122,0.10)`)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/area-${a.id}.webp`} alt="" width={147} height={87} style={css("display: block; width: 100%; height: 66px; object-fit: cover; border-radius: 12px")} />
                <div style={css("margin-top: 7px; font-size: 13.5px; font-weight: 700; color: #24457A")}>{a.en}</div>
                <div style={css("font-size: 10.5px; color: #555555")}>{a.ko}</div>
                {a.id !== "itaewon" && (
                  <span style={css("position: absolute; top: 8px; right: 8px; font-size: 9px; color: #454545; background: #FFFFFF; border-radius: 999px; padding: 2px 7px")}>Soon</span>
                )}
                {a.id === "itaewon" && (
                  <span style={css("position: absolute; top: 8px; right: 8px; font-size: 9px; font-weight: 700; color: #FFFFFF; background: #E65A28; border-radius: 999px; padding: 2px 7px")}>Live</span>
                )}
              </div>
            ))}
          </div>

          {/* buttons */}
          <div style={css("margin-top: auto; padding: 14px 18px 22px; display: flex; flex-direction: column; gap: 9px")}>
            <span style={css("height: 40px; border-radius: 999px; background: #24457A; color: #FFFFFF; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>Tourist Centers</span>
            <span style={css("height: 40px; border-radius: 999px; background: #FFFFFF; color: #24457A; border: 2px solid #24457A; box-sizing: border-box; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center")}>Halal &amp; veg food guide</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
