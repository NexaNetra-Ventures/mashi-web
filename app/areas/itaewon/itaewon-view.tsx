"use client";

import Link from "next/link";
import { useState } from "react";
import { css, HAHMLET } from "@/lib/css";
import { LABEL_STYLE, type Label } from "@/lib/data";
import { Footer } from "../../_components/footer";
import { Header } from "../../_components/header";

const FILTERS: [string, string][] = [["all", "All"], ["halal", "Halal"], ["vegetarian", "Vegetarian"], ["vegan", "Vegan"], ["nopork", "No pork"]];
const NAMES: Record<string, string> = { halal: "Halal", vegetarian: "Vegetarian", vegan: "Vegan", nopork: "No pork" };
const CHIPS: [string, string][] = [["all", "All"], ["Certified", "Certified"], ["Owner-confirmed", "Owner-confirmed"], ["Community-reported", "Community"]];
const TABS: [string, string][] = [["home", "Home"], ["menu", "Menu"], ["reviews", "Reviews"], ["info", "Info"]];

type Spot = { id: string; name: string; cuisine: string; blurb?: string; label: Label; diets: string[]; x: number; y: number };
const SPOTS: Spot[] = [
  { id: "eid", name: "EID Halal Korean Food", cuisine: "Korean home cooking", blurb: "Korean home cooking from a Korean Muslim family, near Seoul Central Mosque.", label: "Certified", diets: ["halal", "nopork"], x: 500, y: 262 },
  { id: "makan", name: "Makan Halal", cuisine: "Korean, fried chicken", blurb: "Korean dishes and fried chicken near the mosque.", label: "Certified", diets: ["halal", "nopork"], x: 570, y: 262 },
  { id: "kervan", name: "Kervan", cuisine: "Turkish kebabs and desserts", blurb: "Turkish kebabs and desserts a short walk from Itaewon Station.", label: "Certified", diets: ["halal", "nopork", "vegetarian"], x: 392, y: 300 },
  { id: "murree", name: "Murree Muslim Food", cuisine: "Pakistani and Korean", label: "Owner-confirmed", diets: ["halal", "nopork"], x: 462, y: 284 },
  { id: "plant", name: "Plant Cafe", cuisine: "Vegan bakery and bowls", label: "Owner-confirmed", diets: ["vegan", "vegetarian", "nopork"], x: 300, y: 380 },
];
const CHECK: Record<Label, string> = {
  Certified: "An official halal certificate. We checked that it’s current.",
  "Owner-confirmed": "Our local team asked the owner about ingredients, broths and sauces.",
  "Community-reported": "Reported by travelers with the same needs.",
};
const PHRASE = { halal: ["돼지고기 들어가요?", "dwaejigogi deureogayo?", "Does this have pork in it?"], vegan: ["이거 비건이에요?", "igeo bigeonieyo?", "Is this vegan?"] };

const ROW = "display: flex; gap: 12px; align-items: center; min-height: 44px; border-bottom: 1px solid #F3ECE4; font-size: 14.5px; color: #222222";
const IC = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "#C94F24", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A7A6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);
const Row = ({ icon, children, trailing }: { icon: React.ReactNode; children: React.ReactNode; trailing?: React.ReactNode }) => (
  <div style={css(ROW)}>
    <span style={css("flex-shrink: 0; display: flex")}>{icon}</span>
    <span style={css("flex: 1; min-width: 0")}>{children}</span>
    {trailing}
  </div>
);
const ACTION = "display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 64px; border: 0; border-radius: 18px; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer";

export function ItaewonView() {
  const [diet, setDiet] = useState("all");
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState("home");
  const [favs, setFavs] = useState<Record<string, boolean>>({});

  const found = SPOTS.filter((s) => (diet === "all" || s.diets.includes(diet)) && (filter === "all" || s.label === filter));
  const selId = found.some((s) => s.id === sel) ? sel : found[0]?.id;
  const n = found.length;
  const d = found.find((s) => s.id === open);
  const fav = d ? !!favs[d.id] : false;
  const toggleFav = () => d && setFavs({ ...favs, [d.id]: !favs[d.id] });
  const ph = d && !d.diets.includes("halal") ? PHRASE.vegan : PHRASE.halal;
  const favIcon = (size: number) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fav ? "#E65A28" : "none"} stroke="#E65A28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
  );
  const pick = (id: string) => {
    setSel(id);
    setOpen(id);
    setTab("home");
  };

  return (
    <div className="mashi">
      <div style={css("background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
        <Header active="areas" uid="itw" />
        <section style={css("max-width: 1240px; margin: 0 auto; padding: 20px 32px 20px")}>
          <nav aria-label="Breadcrumb" style={css("font-size: 14px; color: #555555")}>
            <Link href="/areas" style={css("color: #24457A")}>Areas</Link> <span aria-hidden="true">›</span> Itaewon
          </nav>
          <div style={css("margin-top: 14px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px")}>
            <div style={css("min-width: 0")}>
              <div style={css("display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px")}>
                <h1 style={css(`margin: 0; ${HAHMLET} font-size: clamp(38px, 4.4vw, 54px); line-height: 1.1; letter-spacing: -0.5px; color: #24457A`)}>Itaewon</h1>
                <span lang="ko" style={css(`${HAHMLET} font-size: 26px; color: #555555`)}>이태원</span>
                <span style={css("align-self: center; display: inline-flex; align-items: center; gap: 6px; background: #FFFFFF; border-radius: 999px; padding: 4px 12px 4px 4px; font-size: 13px; color: #454545; box-shadow: 0 6px 16px rgba(36,69,122,0.10)")}>
                  <span aria-hidden="true" style={css("width: 20px; height: 20px; border-radius: 999px; background: #CD7C2F; color: #FFFFFF; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center")}>6</span>Itaewon Station
                </span>
              </div>
              <p style={css("margin: 10px 0 0; font-size: 16px; line-height: 1.6; color: #454545; max-width: 620px")}>Seoul Central Mosque is uphill from Itaewon Station, and the streets around it have the most halal food in Seoul.</p>
            </div>
            <div role="group" aria-label="Dietary need" style={css("display: flex; flex-wrap: wrap; gap: 8px")}>
              {FILTERS.map(([id, label]) => {
                const on = id === diet;
                return (
                  <button key={id} type="button" onClick={() => setDiet(id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 14px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#24457A" : "#FFFFFF"}; background: ${on ? "#24457A" : "#FFFFFF"}; color: ${on ? "#FFFFFF" : "#24457A"}; box-shadow: 0 6px 16px rgba(36,69,122,0.10)`)}>{label}</button>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-label="Places in Itaewon" style={css("max-width: 1240px; margin: 0 auto; padding: 8px 32px 56px; display: flex; flex-wrap: wrap; gap: 24px; align-items: stretch")}>
          <aside aria-label="Itaewon places" style={css("flex: 1 1 360px; max-width: 420px; min-width: 0; align-self: flex-start; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; overflow: hidden; box-shadow: 0 14px 34px rgba(36,69,122,0.12)")}>
            <div style={css("background: #D4F0DF; padding: 22px 22px 18px")}>
              <div style={css("display: flex; align-items: center; gap: 12px")}>
                <span aria-hidden="true" style={css("width: 40px; height: 40px; border-radius: 999px; background: #CD7C2F; color: #FFFFFF; font-family: sans-serif; font-size: 22px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0")}>6</span>
                <div>
                  <h2 lang="ko" style={css(`margin: 0; ${HAHMLET} font-size: 34px; line-height: 1.05; color: #222222`)}>이태원</h2>
                  <p style={css("margin: 2px 0 0; font-size: 14px; color: #454545")}>Itaewon Station area</p>
                </div>
              </div>
              <p style={css("margin: 14px 0 0; font-size: 14.5px; line-height: 1.55")}>Seoul Central Mosque is uphill from Itaewon Station. The streets around it have the most halal food in Korea.</p>
              <p style={css("margin: 8px 0 0; font-size: 13.5px; color: #454545")}>Itaewon Station, exit 3 for the mosque.</p>
            </div>
            <div style={css("padding: 16px 22px 22px")}>
              <div role="group" aria-label="How it was checked" style={css("display: flex; gap: 6px; flex-wrap: wrap")}>
                {CHIPS.map(([id, label]) => {
                  const on = filter === id;
                  return (
                    <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 13.5px; min-height: 38px; padding: 0 14px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#E65A28" : "#E2C2A8"}; background: ${on ? "#FFE9DC" : "#FFFFFF"}; color: ${on ? "#9A3B17" : "#222222"}`)}>{label}</button>
                  );
                })}
              </div>
              <p style={css("margin: 14px 0 0; font-size: 14px; color: #454545")}>{n}{diet === "all" ? "" : ` ${NAMES[diet].toLowerCase()}`} {n === 1 ? "place" : "places"} near Itaewon Station</p>
              <div style={css("margin-top: 10px; display: flex; flex-direction: column; gap: 10px; max-height: 560px; overflow-y: auto; padding: 2px; margin-left: -2px; margin-right: -2px")}>
                {found.map((s, i) => {
                  const on = s.id === selId;
                  const ls = LABEL_STYLE[s.label];
                  return (
                    <article key={s.id} style={css(`border: 2px solid ${on ? "#E65A28" : "#F3ECE4"}; border-radius: 18px; padding: 10px 6px 10px 12px; display: flex; gap: 6px; align-items: center; background: ${on ? "#FFF6EC" : "#FFFFFF"}`)}>
                      <button type="button" onClick={() => pick(s.id)} aria-pressed={on} style={css("flex: 1; min-width: 0; display: flex; gap: 12px; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; font-family: inherit; text-align: left; color: #222222")}>
                        <span aria-hidden="true" style={css(`position: relative; width: 48px; height: 48px; border-radius: 14px; background: #D4F0DF; display: flex; align-items: center; justify-content: center; ${HAHMLET} font-size: 19px; flex-shrink: 0`)}>
                          {s.name.charAt(0)}
                          <span style={css(`position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; border-radius: 999px; border: 2px solid #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: sans-serif; font-size: 11px; font-weight: 700; background: ${on ? "#E65A28" : "#C94F24"}; color: #FFFFFF`)}>{i + 1}</span>
                        </span>
                        <span style={css("flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start")}>
                          <span style={css("font-size: 16px; font-weight: 700")}>{s.name}</span>
                          <span style={css("margin-top: 2px; font-size: 13px; color: #555555")}>{s.cuisine}</span>
                          <span style={css(`margin-top: 6px; font-size: 11.5px; color: ${ls.fg}; background: ${ls.bg}; border-radius: 999px; padding: 3px 9px`)}>{s.label}</span>
                        </span>
                      </button>
                      <button type="button" aria-label={`Save ${s.name}`} style={css("width: 44px; height: 44px; border: 0; border-radius: 999px; background: none; display: flex; align-items: center; justify-content: center; flex-shrink: 0; cursor: pointer")}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E65A28" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
                      </button>
                    </article>
                  );
                })}
                {n === 0 && (
                  <div style={css("text-align: center; padding: 24px 10px; display: flex; flex-direction: column; align-items: center; gap: 12px; background: #FFF6EC; border-radius: 18px")}>
                    <p style={css("margin: 0; font-size: 15px; color: #454545")}>Nothing here yet. Know a good one?</p>
                    <Link href="/about" style={css("text-decoration: none; background: #E65A28; color: #FFFFFF; font-weight: 700; border-radius: 999px; padding: 12px 22px; font-size: 14px")}>Suggest a place</Link>
                  </div>
                )}
              </div>
              <Link href="/tourist-centers" style={css("margin-top: 14px; display: flex; gap: 12px; align-items: center; background: #E6ECF7; border-radius: 18px; padding: 12px 14px; text-decoration: none; color: #222222")}>
                <span aria-hidden="true" style={css("width: 40px; height: 40px; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#24457A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
                </span>
                <span>
                  <span style={css("display: block; font-size: 14.5px; font-weight: 700; color: #24457A")}>Itaewon Tourist Information Center</span>
                  <span style={css("display: block; font-size: 13px; color: #454545; margin-top: 1px")}>Inside Itaewon Station · 10:00–19:00</span>
                </span>
              </Link>
            </div>
          </aside>

          <div style={css("flex: 999 1 520px; min-width: 0; align-self: flex-start; display: grid")}>
            <div style={css("grid-area: 1 / 1; position: relative; width: 100%; aspect-ratio: 5 / 4; border-radius: 26px; overflow: hidden; border: 1px solid #FFFFFF; box-shadow: 0 14px 34px rgba(36,69,122,0.12); background: #F7F1E8")}>
              <ItaewonMap />
              {found.map((s, i) => {
                const on = s.id === selId;
                const size = on ? 44 : 34;
                return (
                  <div key={s.id} style={css(`position: absolute; left: ${s.x / 8}%; top: ${s.y / 6.4}%; transform: translate(-50%, -100%); z-index: ${on ? 3 : 2}`)}>
                    {on && (
                      <span style={css("position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); background: #FFFFFF; border-radius: 16px; padding: 10px 14px; box-shadow: 0 14px 34px rgba(36,69,122,0.18); white-space: nowrap; display: flex; flex-direction: column; gap: 2px; pointer-events: none")}>
                        <span style={css(`${HAHMLET} font-size: 16px; color: #24457A`)}>{s.name}</span>
                        <span style={css("font-size: 12.5px; color: #555555")}>{s.cuisine}</span>
                      </span>
                    )}
                    <button type="button" onClick={() => pick(s.id)} aria-label={`${s.name} on the map`} aria-pressed={on} style={css(`display: block; width: ${size}px; height: ${size}px; padding: 0; border: 3px solid #FFFFFF; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: ${on ? "#E65A28" : "#C94F24"}; cursor: pointer; box-shadow: 0 8px 16px rgba(92,45,27,0.28)`)}>
                      <span style={css(`display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; transform: rotate(45deg); color: #FFFFFF; font-family: sans-serif; font-weight: 700; font-size: ${on ? 16 : 13}px`)}>{i + 1}</span>
                    </button>
                  </div>
                );
              })}
              <button type="button" style={css("position: absolute; top: 16px; left: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border: 0; border-radius: 999px; background: #FFFFFF; color: #24457A; font-family: inherit; font-size: 14px; font-weight: 500; cursor: pointer; box-shadow: 0 8px 20px rgba(36,69,122,0.16)")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#24457A" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>Search this area
              </button>
              <div style={css("position: absolute; right: 16px; top: 16px; display: flex; flex-direction: column; background: #FFFFFF; border-radius: 16px; box-shadow: 0 8px 20px rgba(36,69,122,0.16); overflow: hidden")}>
                <button type="button" aria-label="Zoom in" style={css("width: 44px; height: 44px; border: 0; background: #FFFFFF; color: #24457A; font-size: 22px; cursor: pointer")}>+</button>
                <span aria-hidden="true" style={css("height: 1px; background: #EEE4DB")} />
                <button type="button" aria-label="Zoom out" style={css("width: 44px; height: 44px; border: 0; background: #FFFFFF; color: #24457A; font-size: 22px; cursor: pointer")}>−</button>
              </div>
              <span style={css("position: absolute; left: 16px; bottom: 16px; font-size: 12px; color: #555555; background: rgba(255,255,255,0.9); border-radius: 999px; padding: 4px 10px")}>Illustrated map, not to scale</span>
            </div>

            <div style={css("grid-area: 1 / 1; z-index: 5; align-self: start; padding: 14px; pointer-events: none")}>
              {d && (
                <div role="dialog" aria-label={`${d.name} details`} style={css("pointer-events: auto; width: min(420px, 100%); background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; box-shadow: 0 20px 50px rgba(36,69,122,0.22); overflow: hidden; display: flex; flex-direction: column")}>
                  <div style={css("display: flex; align-items: center; gap: 4px; padding: 10px 10px 10px 6px; border-bottom: 1px solid #F3ECE4")}>
                    <button type="button" onClick={() => setOpen(null)} aria-label="Back to the list" style={css("width: 44px; height: 44px; border: 0; border-radius: 999px; background: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0")}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#24457A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <h2 style={css(`flex: 1; min-width: 0; margin: 0; ${HAHMLET} font-size: 21px; color: #24457A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{d.name}</h2>
                    <button type="button" onClick={toggleFav} aria-pressed={fav} aria-label={`Save ${d.name}`} style={css("width: 44px; height: 44px; border: 0; border-radius: 999px; background: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0")}>{favIcon(22)}</button>
                    <button type="button" onClick={() => setOpen(null)} aria-label="Close details" style={css("width: 44px; height: 44px; border: 0; border-radius: 999px; background: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0")}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#24457A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                  </div>
                  <div style={css("padding: 16px 20px 0")}>
                    <p style={css("margin: 0; font-size: 14.5px; color: #454545")}>
                      {d.cuisine} · <span style={css("display: inline-flex; align-items: center; gap: 5px; vertical-align: middle")}><span aria-hidden="true" style={css("width: 18px; height: 18px; border-radius: 999px; background: #CD7C2F; color: #FFFFFF; font-family: sans-serif; font-size: 11px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center")}>6</span>Itaewon Station</span>
                    </p>
                    <p style={css("margin: 6px 0 0; font-size: 14.5px; color: #222222")}><b>[OPEN / CLOSED]</b> <span style={{ color: "#8A7A6B" }}>·</span> [opens at 00:00]</p>
                    <div style={css("margin-top: 10px; display: flex; flex-wrap: wrap; gap: 6px")}>
                      <span style={css(`font-size: 12.5px; color: ${LABEL_STYLE[d.label].fg}; background: ${LABEL_STYLE[d.label].bg}; border-radius: 999px; padding: 4px 11px`)}>{d.label}</span>
                      {d.diets.map((t) => (
                        <span key={t} style={css("font-size: 12.5px; color: #9A3B17; background: #FFF6EC; border-radius: 999px; padding: 4px 11px")}>{NAMES[t]}</span>
                      ))}
                    </div>
                  </div>
                  <div style={css("padding: 16px 20px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px")}>
                    {["#FFE9DC", "#F3EAD8"].map((bg) => (
                      <div key={bg} style={css(`aspect-ratio: 4 / 3; border-radius: 18px; background: ${bg}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px`)}>
                        <span style={css("font-size: 12px; color: #8A7A6B")}>[Food photo]</span>
                      </div>
                    ))}
                  </div>
                  <div style={css("padding: 14px 20px 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px")}>
                    <button type="button" style={css(`${ACTION}; background: #E65A28; color: #FFFFFF`)}><svg {...IC} stroke="#FFFFFF"><path d="M3 11l18-8-8 18-2-8z" /></svg>Directions</button>
                    <button type="button" style={css(`${ACTION}; background: #FFF6EC; color: #24457A`)}><svg {...IC} stroke="#24457A"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>Call</button>
                    <button type="button" style={css(`${ACTION}; background: #FFF6EC; color: #24457A`)}><svg {...IC} stroke="#24457A"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" /><path d="M12 3v13M7 8l5-5 5 5" /></svg>Share</button>
                    <button type="button" onClick={toggleFav} aria-pressed={fav} style={css(`${ACTION}; background: #FFF6EC; color: #24457A`)}>{favIcon(20)}{fav ? "Saved" : "Save"}</button>
                  </div>
                  <div role="tablist" aria-label="Restaurant details" style={css("margin-top: 16px; padding: 0 12px; display: flex; border-bottom: 1px solid #F3ECE4")}>
                    {TABS.map(([id, label]) => {
                      const on = id === tab;
                      return (
                        <button key={id} type="button" role="tab" onClick={() => setTab(id)} aria-selected={on} style={css(`flex: 1; min-height: 48px; border: 0; background: none; cursor: pointer; font-family: inherit; font-size: 15px; font-weight: ${on ? 700 : 500}; color: ${on ? "#24457A" : "#8A7A6B"}; box-shadow: inset 0 ${on ? "-3px 0 #E65A28" : "0 0 transparent"}`)}>{label}</button>
                      );
                    })}
                  </div>
                  <div style={css("padding: 8px 20px 22px; display: flex; flex-direction: column; gap: 16px")}>
                    {tab === "home" && (
                      <>
                        <div style={css("display: flex; flex-direction: column")}>
                          <Row icon={<svg {...IC}><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>} trailing={<Chevron />}>[ADDRESS], Yongsan-gu, Seoul</Row>
                          <Row icon={<svg {...IC}><circle cx="13" cy="4" r="2" /><path d="M9 21l2-7 3 3v5M7 12l3-4 4 2 3 3" /></svg>} trailing={<Chevron />}>Itaewon Station, exit [X], [N] min walk</Row>
                          <Row icon={<svg {...IC}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>} trailing={<Chevron />}>[OPEN / CLOSED] · [OPENING HOURS]</Row>
                          <Row icon={<svg {...IC}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>} trailing={<button type="button" style={css("border: 0; background: none; color: #24457A; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; min-height: 44px; padding: 0 4px")}>Copy</button>}>[PHONE]</Row>
                          <Row icon={<svg {...IC}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>}><a href="#">[WEBSITE]</a></Row>
                        </div>
                        {d.blurb && <p style={css("margin: 0; font-size: 15px; line-height: 1.6; color: #222222")}>{d.blurb}</p>}
                        <div style={css("background: #FFF6EC; border-radius: 20px; padding: 16px 18px")}>
                          <p style={css(`margin: 0; ${HAHMLET} font-size: 18px; color: #24457A`)}>How we checked</p>
                          <p style={css("margin: 6px 0 0; font-size: 14px; line-height: 1.55; color: #454545")}>{CHECK[d.label]}</p>
                          <p style={css("margin: 6px 0 0; font-size: 13px; color: #555555")}>Last checked [DATE]</p>
                        </div>
                        <div style={css("background: #C94F24; border-radius: 20px; padding: 18px 20px; color: #FFFFFF; box-shadow: 0 16px 36px rgba(230,90,40,0.22)")}>
                          <span style={css("display: inline-block; font-size: 12.5px; color: #9A3B17; background: #FFFFFF; border-radius: 999px; padding: 3px 11px")}>Show this to staff</span>
                          <p lang="ko" style={css(`margin: 10px 0 0; ${HAHMLET} font-size: 28px; line-height: 1.25; color: #FFFFFF`)}>{ph[0]}</p>
                          <p style={css("margin: 4px 0 0; font-size: 14px; color: #FFFFFF")}>{ph[1]} · {ph[2]}</p>
                        </div>
                        <Link href="/about" style={css("align-self: flex-start; font-size: 14px; color: #24457A")}>Report a wrong label</Link>
                      </>
                    )}
                    {tab === "menu" && (
                      <>
                        <p style={css("margin: 8px 0 0; font-size: 14px; color: #555555")}>Dishes that fit {d.diets.map((t) => NAMES[t]).join(", ").toLowerCase()}, as told to our team.</p>
                        <div style={css("display: flex; flex-direction: column")}>
                          {[0, 1, 2].map((i) => (
                            <div key={i} style={css(`display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; ${i < 2 ? "border-bottom: 1px solid #F3ECE4" : ""}`)}>
                              <span style={css("font-size: 15px; font-weight: 700")}>[DISH NAME]</span>
                              <span style={css("font-size: 15px; color: #454545")}>₩[PRICE]</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    {tab === "reviews" && (
                      <div style={css("margin-top: 8px; text-align: center; padding: 26px 16px; background: #FFF6EC; border-radius: 20px; display: flex; flex-direction: column; align-items: center; gap: 10px")}>
                        <p style={css(`margin: 0; ${HAHMLET} font-size: 19px; color: #24457A`)}>No reviews yet</p>
                        <p style={css("margin: 0; font-size: 14px; line-height: 1.55; color: #454545")}>Reviews are grouped by dietary need, so you see what people like you said.</p>
                        <button type="button" style={css("min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #E65A28; color: #FFFFFF; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer")}>Write a review</button>
                      </div>
                    )}
                    {tab === "info" && (
                      <div style={css("display: flex; flex-direction: column")}>
                        <Row icon={<svg {...IC}><path d="M4 21V10l8-6 8 6v11" /><path d="M9 21v-6h6v6" /></svg>}>Prayer space: Seoul Central Mosque, uphill from the station</Row>
                        <Row icon={<svg {...IC}><path d="M3 7h18M6 7v13h12V7M9 7V4h6v3" /></svg>}>[Takeout · Delivery · Group seating]</Row>
                        <Row icon={<svg {...IC}><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /></svg>}>No alcohol served: [CONFIRM]</Row>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}

const MAP_FONT = "var(--font-plex-kr), sans-serif";
const STATIONS: { x: number; y: number; r: number; fs: number; lfs: number; ly: number; name: string; main: boolean }[] = [
  { x: 430, y: 330, r: 15, fs: 14, lfs: 13, ly: 38, name: "Itaewon Stn.", main: true },
  { x: 190, y: 330, r: 11, fs: 11, lfs: 12, ly: 32, name: "Noksapyeong", main: false },
  { x: 680, y: 330, r: 11, fs: 11, lfs: 12, ly: 32, name: "Hangangjin", main: false },
];

function ItaewonMap() {
  return (
    <svg viewBox="0 0 800 640" width="100%" height="100%" role="img" aria-label="Illustrated map of Itaewon showing Itaewon Station, Seoul Central Mosque and the places in the list" style={{ position: "absolute", inset: 0, display: "block" }}>
      <rect x="0" y="0" width="800" height="640" fill="#F7F1E8" />
      <path d="M0 0 H800 V120 C640 150 520 90 380 120 C240 150 120 110 0 140 Z" fill="#DDEFD9" />
      <path d="M0 560 C200 530 420 600 800 540 V640 H0 Z" fill="#CBEAF0" />
      <path d="M60 520 C140 470 260 520 330 480 L360 520 C280 560 160 540 80 560 Z" fill="#E7F3E2" />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 330 H800" strokeWidth="26" />
        <path d="M150 640 C170 520 160 420 190 330 C210 250 200 180 230 110" strokeWidth="20" />
        <path d="M430 330 C450 290 480 260 520 238 C560 216 600 200 650 150" strokeWidth="16" />
        <path d="M300 330 C300 400 330 460 380 520" strokeWidth="14" />
        <path d="M560 330 C580 400 560 460 600 540" strokeWidth="14" />
        <path d="M330 250 C380 260 420 270 470 268" strokeWidth="10" />
        <path d="M230 420 H520" strokeWidth="10" />
        <path d="M640 330 C680 280 700 240 760 210" strokeWidth="12" />
      </g>
      <g fill="none" stroke="#E8DED1" strokeWidth="1.4" strokeLinecap="round"><path d="M0 316 H800 M0 344 H800" /></g>
      <g fontFamily={MAP_FONT} fontSize="14" fill="#8A7A6B">
        <text x="40" y="312">Itaewon-ro</text>
        <text x="560" y="208" transform="rotate(-28 560 208)">Usadan-ro</text>
        <text x="240" y="412">Bogwang-ro</text>
        <text x="156" y="260" transform="rotate(-75 156 260)">Noksapyeong-daero</text>
      </g>
      <text x="360" y="70" fontFamily="var(--font-hahmlet), serif" fontWeight="700" fontSize="20" fill="#4E8A3B">Namsan</text>
      <text x="600" y="600" fontFamily="var(--font-hahmlet), serif" fontWeight="700" fontSize="18" fill="#23606D">Han River 한강</text>
      <g transform="translate(520 210)">
        <rect x="-22" y="-6" width="44" height="22" rx="4" fill="#FFFFFF" stroke="#24457A" strokeWidth="2" />
        <path d="M-14 -6 A14 14 0 0 1 14 -6 Z" fill="#FFFFFF" stroke="#24457A" strokeWidth="2" />
        <path d="M-30 16 V-22 M30 16 V-22" stroke="#24457A" strokeWidth="3" strokeLinecap="round" />
        <text x="0" y="40" textAnchor="middle" fontFamily={MAP_FONT} fontSize="13" fontWeight="700" fill="#24457A">Seoul Central Mosque</text>
      </g>
      {STATIONS.map((s) => (
        <g key={s.name} transform={`translate(${s.x} ${s.y})`}>
          <circle r={s.r} fill="#CD7C2F" stroke="#FFFFFF" strokeWidth={s.main ? 4 : 3} />
          <text y={s.main ? 5 : 4} textAnchor="middle" fontFamily="sans-serif" fontSize={s.fs} fontWeight="700" fill="#FFFFFF">6</text>
          <text y={s.ly} textAnchor="middle" fontFamily={MAP_FONT} fontSize={s.lfs} fontWeight={s.main ? 700 : 400} fill="#5C2D1B">{s.name}</text>
        </g>
      ))}
    </svg>
  );
}
