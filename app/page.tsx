import Link from "next/link";
import { css, HAHMLET } from "@/lib/css";
import { AREA_PHOTOS, AREAS, DIETS, LINES, SPOTS } from "@/lib/data";
import { badge } from "./_components/area-tile";
import { DishPicker } from "./_components/dish-picker";
import { EmailForm } from "./_components/email-form";
import { Faq } from "./_components/faq";
import { Footer } from "./_components/footer";
import { Header } from "./_components/header";
import { PhoneMockup } from "./_components/phone-mockup";
import { Photo } from "./_components/photo";

const SHADOW = "0 14px 34px rgba(36,69,122,0.12)";
const H2 = `margin: 0; ${HAHMLET} font-size: 38px; color: #24457A`;
const areaById = (id: string) => AREAS.find((a) => a.id === id)!;

const EXPLORE = [
  { photo: "hongdae", name: "Hongdae", ko: "홍대", line: "2", station: "Hongik Univ. Station" },
  { photo: "myeongdong", name: "Myeongdong", ko: "명동", line: "4", station: "Myeong-dong Station" },
  { photo: "itaewon", name: "Itaewon", ko: "이태원", line: "6", station: "Itaewon Station" },
  { photo: "namdaemun", name: "Namdaemun", ko: "남대문", line: "4", station: "Hoehyeon Station" },
];

const LABELS = [
  { label: "Certified", fg: "#10471E", bg: "#E1FFE8", title: "An official certificate", text: "For example, halal certification from the Korea Muslim Federation, or a vegan certification. We check the certificate is current." },
  { label: "Owner-confirmed", fg: "#9A3B17", bg: "#FDE9DF", title: "The restaurant told us", text: "Our local team asked the owner about ingredients, broths and sauces, and translated the menu." },
  { label: "Community-reported", fg: "#1F4F9A", bg: "#E3ECFA", title: "Travelers like you", text: "Reviews from people with the same dietary needs. We show how many people confirmed it, and when." },
];

const picks = SPOTS.slice(0, 6).map((s) => ({ ...s, area: areaById(s.area) }));

export default function Home() {
  return (
    <div className="mashi mashi-text">
      <div style={css("background: #FFF6EC")}>
        <Header active="home" dropdown uid="home" />

        <div style={css("position: relative; overflow: hidden; background: #92B3BC url(/images/seoul-hero.webp) center bottom / cover no-repeat")}>
          <div aria-hidden="true" style={css("position: absolute; inset: 0; background: linear-gradient(90deg, rgba(36,69,122,0.78) 0%, rgba(36,69,122,0.55) 42%, rgba(36,69,122,0.06) 72%)")} />
        <section id="map" style={css("position: relative; z-index: 1; max-width: 1640px; margin: 0 auto; padding: 120px 48px 48px; min-height: 660px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start")}>
          <div style={css("flex: 1.45 1 0; min-width: 440px")}>
            <span style={css("display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.85); border: 1px solid #FFFFFF; border-radius: 999px; padding: 6px 14px 6px 6px; font-size: 13.5px; color: #24457A; box-shadow: 0 6px 16px rgba(36,69,122,0.10)")}>
              <span aria-hidden="true" style={css("background: #E65A28; color: #FFFFFF; border-radius: 999px; padding: 2px 10px; font-size: 12px; font-weight: 700")}>New</span>
              Food finder for Seoul, app launching soon
            </span>
            <h1 style={css(`margin: 14px -10vw 0 0; ${HAHMLET} font-size: clamp(32px, 3.3vw, 62px); line-height: 1.02; letter-spacing: -1px; color: #FFFFFF; text-shadow: 0 2px 18px rgba(20,40,80,0.35)`)}>Travel confidently.<br />Eat food you can trust in Seoul.</h1>
            <p style={css("margin: 18px 0 0; font-size: 18px; line-height: 1.6; color: #FFFFFF; max-width: 520px")}>Mashi helps travelers find food that fits their dietary needs, from halal and vegetarian to no pork and allergies, with community insights and expert-verified places.</p>
            <p style={css("margin: 10px 0 0; font-size: 14px; color: rgba(255,255,255,0.85)")}>Mashi comes from 맛있다 (masitda), Korean for “delicious”.</p>
            <div style={css("margin-top: 28px; max-width: 540px")}>
              <EmailForm
                id="email-hero"
                formStyle="display: flex; flex-wrap: wrap; gap: 6px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 999px; padding: 6px; box-shadow: 0 14px 34px rgba(36,69,122,0.12)"
                inputStyle="flex: 1 1 220px; min-width: 0; height: 52px; box-sizing: border-box; border: 0; border-radius: 999px; padding: 0 20px; font-family: inherit; font-size: 16px; background: transparent; outline-offset: 2px"
                buttonStyle="height: 52px; padding: 0 26px; border: 0; border-radius: 999px; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer; background-color: #E65A28; box-shadow: 0 10px 22px rgba(230,90,40,0.28)"
                button="Join the waitlist"
                thanksStyle="background: #FFFFFF; border-radius: 999px; padding: 18px 26px; color: #24457A; box-shadow: 0 14px 34px rgba(36,69,122,0.12)"
              />
            </div>
            <p style={css("margin: 12px 0 0 20px; font-size: 13px; color: rgba(255,255,255,0.85)")}>We’ll email you once when the app launches.</p>
          </div>
          <div style={css("flex: 1 1 0; min-width: 340px; display: flex; justify-content: center")}>
            <PhoneMockup />
          </div>
        </section>
        </div>
      </div>

      <section id="areas" aria-label="Explore by area" style={css("max-width: 100%; margin: 0 auto; padding: 40px 32px 24px")}>
        <h2 style={css(H2)}>Explore by area</h2>
        <p style={css("margin: 6px 0 0; font-size: 16px; color: #555555")}>Start from the neighborhoods you already know.</p>
        <div style={css("margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px")}>
          {EXPLORE.map((e) => {
            const photo = AREA_PHOTOS[e.photo];
            return (
              <Link key={e.name} href={e.photo === "itaewon" ? "/areas/itaewon" : "/areas"} style={css(`position: relative; display: block; overflow: hidden; border-radius: 26px; text-decoration: none; color: #222222; border: 1px solid #FFFFFF; box-shadow: ${SHADOW}; background: rgba(255,246,236,0.7)`)}>
                <div style={css("position: relative; padding: 18px 18px 20px; display: flex; flex-direction: column; align-items: center; gap: 6px")}>
                  <Photo alt={photo.alt} tint={photo.tint} style="width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 18px; display: block" />
                  <span style={css(`margin-top: 8px; ${HAHMLET} font-size: 28px; line-height: 1.1; color: #24457A`)}>{e.name}</span>
                  <span style={css("font-size: 16px; color: #555555")}>{e.ko}</span>
                  <span style={css("margin-top: 6px; display: inline-flex; align-items: center; gap: 6px; background: #FFFFFF; border-radius: 999px; padding: 4px 12px 4px 4px; font-size: 13px; color: #454545")}>
                    <span aria-hidden="true" style={css(`width: 20px; height: 20px; border-radius: 999px; background: ${LINES[e.line]}; color: #FFFFFF; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center`)}>{e.line}</span>
                    {e.station}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="picks" style={css("max-width: 100%; margin: 0 auto; padding: 48px 32px 56px; position: relative")}>
        <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; position: relative")}>
          <div>
            <h2 style={css(H2)}>Today’s spots</h2>
            <p style={css("margin: 6px 0 0; font-size: 16px; color: #555555")}>Places worth the trip today, near stations you’ll pass anyway.</p>
          </div>
          <Link href="/#map" style={css("font-size: 15px; color: #24457A")}>See all on the map</Link>
        </div>
        <ol aria-label="Today’s route" style={css(`list-style: none; margin: 24px 0 0; padding: 14px 22px; display: flex; flex-wrap: wrap; align-items: center; row-gap: 12px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; box-shadow: ${SHADOW}`)}>
          {picks.map((p, i) => (
            <li key={p.name} style={css(`display: flex; align-items: center; gap: 8px; ${i > 0 ? "flex: 1 1 auto; padding-left: 8px" : "flex: 0 0 auto"}`)}>
              {i > 0 && <span aria-hidden="true" style={css(`flex: 1 1 40px; min-width: 28px; height: 4px; border-radius: 2px; background: ${LINES[p.area.line]}`)} />}
              <span aria-hidden="true" style={css(badge(p.area.line, 26))}>{p.area.line}</span>
              <span style={css("font-size: 14px; font-weight: 500; color: #24457A; white-space: nowrap")}>{p.area.en}</span>
            </li>
          ))}
        </ol>
        <div style={css("margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px")}>
          {picks.map((p) => (
            <article key={p.name} style={css(`position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 22px 22px 20px; box-shadow: ${SHADOW}`)}>
              <div style={css("position: relative; margin: -22px -22px 0; padding: 16px 22px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px")}>
                <div aria-hidden="true" style={css(`position: absolute; inset: 0; background: ${p.area.bg}; opacity: 0.55`)} />
                <span style={css("position: relative; display: inline-flex; align-items: center; gap: 6px; background: #FFFFFF; border-radius: 999px; padding: 4px 12px 4px 4px; font-size: 13px; line-height: 20px; color: #454545; white-space: nowrap")}>
                  <span aria-hidden="true" style={css(badge(p.area.line, 18))}>{p.area.line}</span>
                  {p.area.en} Station
                </span>
              </div>
              <h3 style={css(`position: relative; margin: 14px 0 0; ${HAHMLET} font-size: 24px; line-height: 1.2; color: #24457A`)}>{p.name}</h3>
              <p style={css("margin: 0; font-size: 14.5px; line-height: 1.55; color: #454545")}>{p.blurb}</p>
              <div style={css("margin-top: auto; padding-top: 8px; display: flex; flex-wrap: wrap; gap: 6px")}>
                {p.diets.map((d) => (
                  <span key={d} style={css("font-size: 12.5px; color: #9A3B17; background: #FFF6EC; border-radius: 999px; padding: 4px 11px")}>{DIETS.find((x) => x[0] === d)?.[1]}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="crave-title" style={css("background: #FFF6EC")}>
        <div style={css("max-width: 100%; margin: 0 auto; padding: 56px 32px")}>
          <h2 id="crave-title" style={css(H2)}>Craving something?</h2>
          <p style={css("margin: 6px 0 0; font-size: 16px; color: #454545")}>Pick a dish and we’ll show you what to ask before you order.</p>
          <DishPicker />
        </div>
      </section>

      <section id="labels" style={css("max-width: 100%; margin: 0 auto; padding: 64px 32px")}>
        <h2 style={css(H2)}>How we verify each place</h2>
        <p style={css("margin: 6px 0 0; font-size: 16px; color: #454545; max-width: 640px; line-height: 1.6")}>Every spot shows where its dietary information comes from, so you can decide what you’re comfortable with before you walk in.</p>
        <div style={css("margin-top: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px")}>
          {LABELS.map((l) => (
            <div key={l.label} style={css("border: 1px solid #E8E8E8; border-radius: 24px; padding: 24px")}>
              <span style={css(`font-size: 13px; color: ${l.fg}; background: ${l.bg}; border-radius: 999px; padding: 4px 12px`)}>{l.label}</span>
              <h3 style={css("margin: 16px 0 0; font-size: 18px")}>{l.title}</h3>
              <p style={css("margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: #454545")}>{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" style={css("background: #FFF6EC")}>
        <div style={css("max-width: 820px; margin: 0 auto; padding: 64px 32px")}>
          <h2 style={css(H2)}>Questions</h2>
          <Faq />
        </div>
      </section>

      <section id="team" style={css("max-width: 100%; margin: 0 auto; padding: 64px 32px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center")}>
        <div style={css("flex: 1 1 380px; min-width: 0")}>
          <h2 style={css(H2)}>Our team</h2>
          <p style={css("margin: 10px 0 0; font-size: 16px; line-height: 1.65; color: #454545; max-width: 480px")}>We’ve been where you are: scanning menus, translating ingredients and wondering if it’s safe to eat. That’s exactly why we built Mashi.</p>
        </div>
        <div style={css("flex: 1 1 520px; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px")}>
          {[
            { initial: "K", bg: "#FFE9DC", fg: "#24457A", name: "Kaydee", role: "Founder", line: "[One line about why you started Mashi]" },
            { initial: "[ ]", bg: "#FDE9DF", fg: "#9A3B17", name: "[NAME]", role: "Operations and UX lead", line: "[One line about their role]" },
          ].map((m) => (
            <div key={m.name} style={css("display: flex; gap: 16px; align-items: center; border: 1px solid #E8E8E8; border-radius: 24px; padding: 20px")}>
              <div aria-hidden="true" style={css(`width: 72px; height: 72px; border-radius: 999px; background: ${m.bg}; display: flex; align-items: center; justify-content: center; ${HAHMLET} font-size: 28px; color: ${m.fg}; flex-shrink: 0`)}>{m.initial}</div>
              <div>
                <h3 style={css("margin: 0; font-size: 18px")}>{m.name}</h3>
                <p style={css("margin: 2px 0 0; font-size: 14px; color: #555555")}>{m.role}</p>
                <p style={css("margin: 6px 0 0; font-size: 14px; line-height: 1.5")}>{m.line}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer variant="home" />
    </div>
  );
}
