"use client";

import { useState } from "react";
import { css, HAHMLET } from "@/lib/css";
import { Footer } from "../_components/footer";
import { Header } from "../_components/header";

const ALL = "3 languages: English, Chinese, Japanese";
type Center = { g: string; area: string; bg: string; name: string; address: string; hours: string; langs: string; phone: string; tel: string; note?: string };

const CENTERS: Center[] = [
  { g: "center", area: "Jung-gu", bg: "#F3EAD8", name: "KTO Tourist Information Center", address: "5F HiKR Ground, 40 Cheonggyecheon-ro, Jung-gu", hours: "10:00–19:00, open all year", langs: "Korean, English, Japanese, Chinese", phone: "02-729-9497", tel: "tel:+8227299497" },
  { g: "center", area: "Jongno", bg: "#F3EAD8", name: "Seoul Tourism Plaza", address: "1F Samil Building, 85 Cheonggyecheon-ro, Jongno-gu", hours: "09:00–18:00", langs: ALL, phone: "02-6365-3100", tel: "tel:+82263653100" },
  { g: "center", area: "Myeongdong", bg: "#FFF0C7", name: "Myeongdong Tourist Information Center", address: "1F Annex, Hana Financial Group Myeongdong", hours: "09:00–18:00, closed Seollal and Chuseok", langs: ALL, phone: "02-778-0333", tel: "tel:+8227780333" },
  { g: "center", area: "Gwanghwamun", bg: "#F3EAD8", name: "Gwanghwamun Tourist Information Center", address: "145-2 Sejong-daero, Jongno-gu, in front of Dongwha Duty Free", hours: "10:00–19:00, closed Saturdays", langs: "English, Chinese, Japanese, Thai", phone: "02-735-8688", tel: "tel:+8227358688" },
  { g: "center", area: "Jongno", bg: "#F3EAD8", name: "Jongno Tourist Information Center", address: "85 Cheonggyecheon-ro, Jongno-gu, in front of Samil Building", hours: "10:00–19:00", langs: "Ask staff on arrival", phone: "070-7008-3322", tel: "tel:+827070083322" },
  { g: "center", area: "Namdaemun", bg: "#FFE9DC", name: "Namdaemun Market Tourist Information Center", address: "2-2 Namdaemun-ro, Jung-gu, next to the traffic police post", hours: "10:00–19:00", langs: ALL, phone: "02-752-1913", tel: "tel:+8227521913" },
  { g: "center", area: "Dongdaemun", bg: "#E7E4F8", name: "Dongdaemun Tourist Information Center", address: "18-21 Euljiro 6-ga, Jung-gu, in front of Good Morning City", hours: "10:00–01:00", langs: ALL, phone: "02-2236-9135", tel: "tel:+82222369135" },
  { g: "west", area: "Itaewon", bg: "#D4F0DF", name: "Itaewon Tourist Information Center", address: "Inside Itaewon Station (Line 6), 177 Itaewon-ro, Yongsan-gu", hours: "10:00–19:00", langs: ALL, phone: "02-3785-0942", tel: "tel:+82237850942" },
  { g: "west", area: "Sinchon", bg: "#FFE9DC", name: "Sinchon Tourist Information Center", address: "30 Sinchonnyeok-ro, Seodaemun-gu", hours: "10:00–19:00, closed Mondays, Seollal and Chuseok", langs: "Ask staff on arrival", phone: "02-363-7833", tel: "tel:+8223637833" },
  { g: "south", area: "Express Bus Terminal", bg: "#EDE7F6", name: "Goto Mall Tourist Information Center", address: "Underground walkway, 333 Banpo-daero, Seocho-gu", hours: "11:00–20:00", langs: ALL, phone: "02-536-9472", tel: "tel:+8225369472" },
  { g: "south", area: "Seocho", bg: "#EDE7F6", name: "Seocho Tourist Information Center", address: "1318-7 Seocho-dong, Seocho-gu", hours: "10:00–19:00 once it reopens", langs: "Ask staff on arrival", phone: "070-7008-0120", tel: "tel:+827070080120", note: "Closed until Jan 2027" },
  { g: "air", area: "Incheon Airport", bg: "#E2EEF9", name: "Incheon Airport Terminal 1", address: "1F arrivals, in front of Exit 10, Passenger Terminal 1", hours: "09:00–18:00", langs: ALL, phone: "032-743-3270", tel: "tel:+82327433270" },
  { g: "air", area: "Gimpo Airport", bg: "#E2EEF9", name: "Gimpo Airport International Terminal", address: "Level 1, arrivals floor, International Terminal", hours: "09:00–18:00, open daily", langs: "Chinese, Japanese", phone: "02-2660-2486", tel: "tel:+82226602486" },
];
const GROUPS: [string, string][] = [["all", "All"], ["center", "City center"], ["west", "Itaewon & Sinchon"], ["south", "Gangnam side"], ["air", "Airports"]];

const PHONE_PATH = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z";
const IC = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "#C94F24", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, style: { flexShrink: 0, marginTop: 2 } } as const;
const LINE = "display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px; line-height: 1.5; color: #454545";

export function TouristView() {
  const [g, setG] = useState("all");
  const list = CENTERS.filter((c) => g === "all" || c.g === g);
  return (
    <div className="mashi">
      <div style={css("background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
        <Header active="tourist" uid="tour" />
        <section style={css("max-width: 1240px; margin: 0 auto; padding: 28px 32px 32px")}>
          <h1 style={css(`margin: 0; ${HAHMLET} font-size: clamp(38px, 4.4vw, 54px); line-height: 1.1; letter-spacing: -0.5px; color: #24457A`)}>Tourist information centers</h1>
          <p style={css("margin: 12px 0 0; font-size: 17px; line-height: 1.6; color: #454545; max-width: 640px")}>Free, walk-in help across Seoul with maps, transport, tickets and directions. Most centers have staff who speak English, Chinese and Japanese.</p>
          <div style={css("margin-top: 24px; display: flex; flex-wrap: wrap; gap: 20px; align-items: stretch")}>
            <div style={css("flex: 1 1 520px; min-width: 0; background: #C94F24; border: 1px solid #FFFFFF; border-radius: 26px; padding: 26px 28px; box-sizing: border-box; box-shadow: 0 16px 36px rgba(230,90,40,0.22); color: #FFFFFF; display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between")}>
              <div style={css("min-width: 0; flex: 1 1 280px")}>
                <span style={css("display: inline-block; font-size: 13px; color: #9A3B17; background: #FFFFFF; border-radius: 999px; padding: 4px 12px")}>Can’t get to a center?</span>
                <p style={css(`margin: 12px 0 0; ${HAHMLET} font-size: 30px; line-height: 1.2; color: #FFFFFF`)}>Call 1330, the Korea Travel Helpline</p>
                <p style={css("margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: #FFFFFF")}>Open 24 hours. Dial 1330 from a Korean phone, or +82-2-1330 from abroad. You can also use the free online call or chat on VisitKorea.</p>
              </div>
              <a href="tel:+8221330" style={css("display: inline-flex; align-items: center; gap: 10px; height: 56px; padding: 0 24px; border-radius: 999px; background: #FFFFFF; color: #9A3B17; font-size: 16px; font-weight: 700; text-decoration: none; white-space: nowrap")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9A3B17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PHONE_PATH} /></svg>Call 1330
              </a>
            </div>
            <div style={css("flex: 1 1 340px; min-width: 0; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 26px 28px; box-sizing: border-box; box-shadow: 0 14px 34px rgba(36,69,122,0.12)")}>
              <p style={css(`margin: 0; ${HAHMLET} font-size: 22px; color: #24457A`)}>Mashi tip</p>
              <p style={css("margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: #454545")}>Staff can point you to the nearest Muslim-friendly restaurants and prayer rooms. Ask if they have a printed guide you can take with you.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="list-title" style={css("max-width: 1240px; margin: 0 auto; padding: 16px 32px 56px")}>
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px")}>
            <div>
              <h2 id="list-title" style={css(`margin: 0; ${HAHMLET} font-size: 38px; color: #24457A`)}>Centers in Seoul</h2>
              <p style={css("margin: 6px 0 0; font-size: 16px; color: #555555")}>{list.length} {list.length === 1 ? "center" : "centers"}, with hours, languages and phone numbers.</p>
            </div>
            <div role="group" aria-label="Filter by area" style={css("display: flex; flex-wrap: wrap; gap: 8px")}>
              {GROUPS.map(([id, label]) => {
                const on = id === g;
                return (
                  <button key={id} type="button" onClick={() => setG(id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 14px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#24457A" : "#FFFFFF"}; background: ${on ? "#24457A" : "#FFFFFF"}; color: ${on ? "#FFFFFF" : "#24457A"}; box-shadow: 0 6px 16px rgba(36,69,122,0.10)`)}>{label}</button>
                );
              })}
            </div>
          </div>
          <div style={css("margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px")}>
            {list.map((c) => (
              <article key={c.name} style={css("position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 10px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 22px 22px 22px; box-shadow: 0 14px 34px rgba(36,69,122,0.12)")}>
                <div style={css("position: relative; margin: -22px -22px 0; padding: 16px 22px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px")}>
                  <div aria-hidden="true" style={css(`position: absolute; inset: 0; background: ${c.bg}; opacity: 0.55`)} />
                  <span style={css("position: relative; display: inline-flex; align-items: center; background: #FFFFFF; border-radius: 999px; padding: 4px 12px; font-size: 13px; line-height: 20px; color: #454545; white-space: nowrap")}>{c.area}</span>
                  {c.note && <span style={css("position: relative; font-size: 12.5px; line-height: 20px; border-radius: 999px; padding: 2px 11px; color: #9A3B17; background: #FFFFFF; white-space: nowrap")}>{c.note}</span>}
                </div>
                <h3 style={css(`margin: 10px 0 0; ${HAHMLET} font-size: 23px; line-height: 1.2; color: #24457A`)}>{c.name}</h3>
                <div style={css(LINE)}><svg {...IC}><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg><span>{c.address}</span></div>
                <div style={css(LINE)}><svg {...IC}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{c.hours}</span></div>
                <div style={css(LINE)}><svg {...IC}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg><span>{c.langs}</span></div>
                <div style={css("margin-top: auto; padding-top: 8px; display: flex; flex-wrap: wrap; gap: 8px")}>
                  <a href={c.tel} style={css("display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; background: #FFF6EC; color: #9A3B17; font-size: 14px; font-weight: 500; text-decoration: none")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9A3B17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PHONE_PATH} /></svg>{c.phone}
                  </a>
                  <a href={`https://map.naver.com/p/search/${encodeURIComponent(c.name)}`} target="_blank" rel="noreferrer" style={css("display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; background: #E6ECF7; color: #24457A; font-size: 14px; font-weight: 500; text-decoration: none")}>Directions</a>
                </div>
              </article>
            ))}
          </div>
          <p style={css("margin: 24px 0 0; font-size: 13.5px; line-height: 1.6; color: #555555")}>
            Hours and phone numbers from <a href="https://english.visitseoul.net/tourist-Information-center">VisitSeoul</a> and <a href="https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140634">VisitKorea</a>, checked December 2026. Hours change on public holidays, so call ahead.
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
}
