"use client";

import Link from "next/link";
import { useState } from "react";
import { css, HAHMLET, SR_ONLY } from "@/lib/css";
import { AREAS, DIETS, LABEL_STYLE, SPOTS, dietName, type Label } from "@/lib/data";
import { AreaTile, badge } from "../_components/area-tile";
import { Footer } from "../_components/footer";
import { Header } from "../_components/header";

const pill = (on: boolean) =>
  `font-family: inherit; font-size: 14px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#24457A" : "#FFFFFF"}; background: ${on ? "#24457A" : "#FFFFFF"}; color: ${on ? "#FFFFFF" : "#24457A"}; box-shadow: 0 6px 16px rgba(36,69,122,0.10)`;

const CHIPS: [string, string][] = [["all", "All"], ["Certified", "Certified"], ["Owner-confirmed", "Owner-confirmed"], ["Community-reported", "Community"]];

const HELP: Record<string, [[string, string], [string, string]]> = {
  itaewon: [["Prayer space", "Seoul Central Mosque, 10 minutes uphill."], ["Tourist center", "Itaewon Tourist Information Center, exit 4."]],
  myeongdong: [["Prayer space", "Prayer room at the Myeongdong tourist center."], ["Tourist center", "Myeongdong Tourist Information Center, exit 5."]],
  hongdae: [["Prayer space", "Ask at the tourist center for the nearest room."], ["Tourist center", "Hongdae Tourist Information Center, exit 9."]],
  gangnam: [["Prayer space", "Prayer room at COEX, one stop away."], ["Tourist center", "Gangnam Tourist Information Center, exit 10."]],
};

export function AreasExplorer() {
  const [diet, setDiet] = useState("halal");
  const [openId, setOpenId] = useState("itaewon");
  const [filter, setFilter] = useState("all");
  const label = dietName(diet);
  const match = (id: string) => SPOTS.filter((s) => s.area === id && s.diets.includes(diet));
  const pickArea = (id: string) => () => {
    setOpenId(id);
    setFilter("all");
  };
  const cur = AREAS.find((a) => a.id === openId)!;
  const found = match(cur.id);
  const list = found.filter((s) => filter === "all" || s.label === filter);
  const h = HELP[cur.id] ?? [["Prayer space", `We’re still mapping prayer rooms in ${cur.en}.`], ["Tourist center", "Free help in English, Chinese and Japanese."]];
  const help = [
    { mark: "☾", bg: "#E6ECF7", fg: "#24457A", title: h[0][0], text: h[0][1] },
    { mark: "i", bg: "#E6ECF7", fg: "#24457A", title: h[1][0], text: h[1][1] },
    { mark: "가", bg: "#FDE9DF", fg: "#9A3B17", title: "Make a diet card in Korean", text: "Show staff what you can’t eat." },
  ];

  return (
    <div className="mashi mashi-text">
      <div style={css("background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
        <Header active="areas" dropdown uid="areas" />
        <section style={css("max-width: 1240px; margin: 0 auto; padding: 28px 32px 28px; display: flex; flex-direction: column; gap: 18px")}>
          <div style={css("min-width: 0")}>
            <h1 style={css(`margin: 0; ${HAHMLET} font-size: clamp(38px, 4.4vw, 54px); line-height: 1.1; letter-spacing: -0.5px; color: #24457A`)}>Explore Seoul by area</h1>
            <p style={css("margin: 12px 0 0; font-size: 17px; line-height: 1.6; color: #454545; max-width: 560px")}>Pick a neighborhood you already know and see what you can eat near the station, with a clear label for how each place was checked.</p>
          </div>
          <form role="search" onSubmit={(e) => e.preventDefault()} style={css("display: flex; gap: 12px; width: 100%")}>
            <label htmlFor="where" style={css(SR_ONLY)}>Search a neighborhood or station</label>
            <input id="where" type="text" placeholder="Where do you want to eat?" style={css("flex: 1; min-width: 0; height: 64px; box-sizing: border-box; border: 1px solid #EEE4DB; border-radius: 18px; padding: 0 22px; background: #FFFFFF; font-family: inherit; font-size: 18px; color: #222222; box-shadow: 0 6px 20px rgba(92,45,27,0.06); outline-offset: 3px")} />
            <button type="submit" aria-label="Search" style={css("width: 64px; height: 64px; flex-shrink: 0; border: 0; border-radius: 18px; background: #E65A28; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 6px 20px rgba(230,90,40,0.22)")}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
          </form>
          <div style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px")}>
            <span style={css("font-size: 14px; color: #9A3B17; margin-right: 4px")}>Popular with visitors</span>
            {["itaewon", "myeongdong", "hongdae", "gangnam"].map((id) => {
              const a = AREAS.find((x) => x.id === id)!;
              const on = id === openId;
              return (
                <button key={id} type="button" onClick={pickArea(id)} aria-pressed={on} style={css(`display: inline-flex; align-items: baseline; gap: 6px; min-height: 44px; padding: 0 16px; border-radius: 999px; cursor: pointer; font-family: inherit; color: #222222; border: 1px solid ${on ? "#E65A28" : "#C9C9C9"}; background: ${on ? a.bg : "#FFFFFF"}`)}>
                  <span lang="ko" style={css(`${HAHMLET} font-size: 16px`)}>{a.ko}</span>
                  <span style={css("font-size: 13px; color: #454545")}>{a.en}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div style={css("max-width: 1240px; margin: 0 auto; padding: 0 32px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px")}>
        <span id="diet-label" style={css("font-size: 14px; color: #555555")}>Show places for</span>
        <div role="group" aria-labelledby="diet-label" style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
          {DIETS.map(([id, name]) => (
            <button key={id} type="button" onClick={() => { setDiet(id); setFilter("all"); }} aria-pressed={id === diet} style={css(pill(id === diet))}>{name}</button>
          ))}
        </div>
      </div>

      <main style={css("max-width: 1240px; margin: 0 auto; padding: 0 32px 40px; display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start")}>
        <section aria-label="Seoul area map" style={css("flex: 999 1 560px; min-width: 0; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 28px; padding: 18px; box-shadow: 0 14px 34px rgba(36,69,122,0.12)")}>
          <div style={css("display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: 7.5rem 7.5rem 7.5rem 2.75rem 8rem 8rem; gap: 10px")}>
            {AREAS.map((a) => (
              <AreaTile key={a.id} area={a} size="lg" count={match(a.id).length} selected={a.id === openId} dietLabel={label} onPick={pickArea(a.id)} />
            ))}
            <div style={css("grid-column: 1 / -1; grid-row: 4; background: #DDF1F5; border-radius: 999px; display: flex; align-items: center; justify-content: center; gap: 12px; color: #23606D; overflow: hidden")}>
              <Wave />
              <span lang="ko" style={css(`${HAHMLET} font-size: 17px`)}>한강</span>
              <span style={css("font-size: 13px")}>Han River</span>
              <Wave />
            </div>
          </div>
          <p style={css("margin: 14px 4px 0; font-size: 13px; color: #555555; display: flex; align-items: center; gap: 8px")}>
            <span aria-hidden="true" style={css(badge("2", 20))}>2</span>The colored number is the subway line for that area’s main station.
          </p>
        </section>

        <aside aria-label={`${cur.en} places`} style={css("flex: 1 1 360px; min-width: 0; background: #FFFFFF; border: 1px solid #EEE4DB; border-radius: 28px; overflow: hidden")}>
          <div style={css(`background: ${cur.bg}; padding: 22px 22px 18px`)}>
            <div style={css("display: flex; align-items: center; gap: 12px")}>
              <span aria-hidden="true" style={css(badge(cur.line, 40))}>{cur.line}</span>
              <div>
                <h2 lang="ko" style={css(`margin: 0; ${HAHMLET} font-size: 34px; line-height: 1.05`)}>{cur.ko}</h2>
                <p style={css("margin: 2px 0 0; font-size: 14px; color: #454545")}>{cur.en} Station area</p>
              </div>
            </div>
            <p style={css("margin: 14px 0 0; font-size: 14.5px; line-height: 1.55")}>{cur.tip}</p>
            <p style={css("margin: 8px 0 0; font-size: 13.5px; color: #454545")}>{cur.exits}</p>
          </div>
          <div style={css("padding: 16px 22px 22px")}>
            <div role="group" aria-label="How it was checked" style={css("display: flex; gap: 6px; flex-wrap: wrap")}>
              {CHIPS.map(([id, text]) => {
                const on = filter === id;
                return (
                  <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 13.5px; min-height: 38px; padding: 0 14px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#E65A28" : "#E2C2A8"}; background: ${on ? "#FFE9DC" : "#FFFFFF"}; color: ${on ? "#9A3B17" : "#222222"}`)}>{text}</button>
                );
              })}
            </div>
            <p style={css("margin: 14px 0 0; font-size: 14px; color: #454545")}>
              {found.length ? `${found.length} ${label.toLowerCase()} ${found.length === 1 ? "place" : "places"} near ${cur.en} Station` : ""}
            </p>
            <div style={css("margin-top: 10px; display: flex; flex-direction: column; gap: 10px")}>
              {list.map((s) => {
                const ls = LABEL_STYLE[s.label as Label];
                return (
                  <article key={s.name} style={css("border: 1px solid #EEE4DB; border-radius: 18px; padding: 12px 14px; display: flex; gap: 12px; align-items: center")}>
                    <div aria-hidden="true" style={css(`width: 48px; height: 48px; border-radius: 14px; background: ${cur.bg}; display: flex; align-items: center; justify-content: center; ${HAHMLET} font-size: 19px; flex-shrink: 0`)}>{s.name.charAt(0)}</div>
                    <div style={css("flex: 1; min-width: 0")}>
                      <h3 style={css("margin: 0; font-size: 16px; font-weight: 700")}>{s.name}</h3>
                      <p style={css("margin: 2px 0 0; font-size: 13px; color: #555555")}>{s.cuisine}</p>
                      <span style={css(`display: inline-block; margin-top: 6px; font-size: 11.5px; color: ${ls.fg}; background: ${ls.bg}; border-radius: 999px; padding: 3px 9px`)}>{s.label}</span>
                    </div>
                    <button type="button" aria-label={`Save ${s.name}`} style={css("width: 44px; height: 44px; border: 0; background: none; border-radius: 999px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer")}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E65A28" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
                    </button>
                  </article>
                );
              })}
              {list.length === 0 && (
                <div style={css("text-align: center; padding: 24px 10px; display: flex; flex-direction: column; align-items: center; gap: 12px; background: #FFF6EC; border-radius: 18px")}>
                  <p style={css("margin: 0; font-size: 15px; color: #454545")}>
                    {found.length ? "No places with this label yet." : `No ${label.toLowerCase()} places listed around ${cur.en} yet.`}
                  </p>
                  <Link href="/about" style={css("text-decoration: none; background: #E65A28; color: #FFFFFF; font-weight: 700; border-radius: 999px; padding: 12px 22px; font-size: 14px")}>Suggest a place</Link>
                </div>
              )}
            </div>
            {list.length > 0 && (
              <Link href={cur.id === "itaewon" ? "/areas/itaewon" : "/areas"} style={css("display: inline-block; margin-top: 14px; font-size: 14.5px; font-weight: 700; color: #C94F24")}>See all places in {cur.en}</Link>
            )}
          </div>
        </aside>
      </main>

      <section aria-label="Help near this area" style={css("max-width: 1240px; margin: 0 auto; padding: 0 32px 64px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px")}>
        {help.map((x) => (
          <Link key={x.title} href={x.mark === "i" ? "/tourist-centers" : "/about"} style={css("text-decoration: none; display: flex; gap: 14px; align-items: center; border: 1px solid #EEE4DB; border-radius: 22px; padding: 16px 18px")}>
            <span aria-hidden="true" style={css(`width: 44px; height: 44px; border-radius: 14px; background: ${x.bg}; color: ${x.fg}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; ${HAHMLET} font-size: 18px`)}>{x.mark}</span>
            <span>
              <span style={css("display: block; font-size: 15.5px; font-weight: 700")}>{x.title}</span>
              <span style={css("display: block; font-size: 13.5px; color: #555555; margin-top: 2px")}>{x.text}</span>
            </span>
          </Link>
        ))}
      </section>

      <Footer variant="home" />
    </div>
  );
}

function Wave() {
  return (
    <svg width="160" height="12" viewBox="0 0 160 12" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M1 6c5-4 10-4 15 0s10 4 15 0 10-4 15 0 10 4 15 0 10-4 15 0 10 4 15 0 10-4 15 0 10 4 15 0 10-4 15 0 10 4 15 0 4-2 4-2" />
    </svg>
  );
}
