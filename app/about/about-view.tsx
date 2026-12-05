"use client";

import { useState } from "react";
import { css, HAHMLET } from "@/lib/css";
import { Footer } from "../_components/footer";
import { Header } from "../_components/header";

const SHADOW = "0 14px 34px rgba(36,69,122,0.12)";
const H2 = `margin: 0; ${HAHMLET} font-size: 38px; color: #24457A`;
const TABS: [string, string][] = [["about", "About us"], ["disc", "Dietary disclaimers"], ["fb", "Feedback"], ["contact", "Contact"]];
const TYPES = [
  { id: "label", label: "A wrong label", msg: "What did you notice?", hint: "e.g. The menu now has pork in the broth." },
  { id: "place", label: "Suggest a place", msg: "Why should we add it?", hint: "What you ate, and what dietary needs it fits." },
  { id: "other", label: "Something else", msg: "Your message", hint: "Ideas, bugs, anything." },
];
const INPUT = "height: 52px; box-sizing: border-box; border: 1px solid #E3DCD4; border-radius: 16px; padding: 0 16px; font-family: inherit; font-size: 15px; background: #FFFFFF";

const DISC = [
  { label: "Certified", fg: "#10471E", bg: "#E1FFE8", title: "An official certificate", text: "Issued by a body such as the Korea Muslim Federation. We show it and check it’s current, but we don’t issue it." },
  { label: "Owner-confirmed", fg: "#9A3B17", bg: "#FDE9DF", title: "The restaurant told us", text: "Our team asked the owner about ingredients, broths and sauces. It’s their word, not an inspection." },
  { label: "Community-reported", fg: "#1F4F9A", bg: "#E3ECFA", title: "Travelers like you", text: "Reports from people with the same needs. We show how many confirmed it, and when." },
];
const CANT: [string, string][] = [
  ["Things change.", "Recipes, suppliers and owners change. A place checked last month may be different today."],
  ["Shared kitchens.", "Most restaurants cook everything in one kitchen, so contact with pork, alcohol or allergens is possible."],
  ["Allergies.", "Mashi isn’t medical advice. If you have a serious allergy, tell staff every time and carry your own medication."],
  ["Always ask.", "If you’re unsure, ask before you order. Our phrase cards show you how."],
];
const CONTACTS = [
  { title: "General questions", mail: "[hello@your-domain]", bg: "#E6ECF7", stroke: "#24457A", icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></> },
  { title: "Restaurants and partners", mail: "[partners@your-domain]", bg: "#FDE9DF", stroke: "#9A3B17", icon: <><path d="M3 10h18l-1.5-5h-15z" /><path d="M5 10v9h14v-9" /><path d="M10 19v-5h4v5" /></> },
  { title: "Press", mail: "[press@your-domain]", bg: "#F3EAD8", stroke: "#5C2D1B", icon: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h5" /></> },
];

export function AboutView() {
  const [tab, setTab] = useState("about");
  const [type, setType] = useState("label");
  const cur = TYPES.find((t) => t.id === type)!;
  return (
    <div className="mashi">
      <div style={css("background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
        <Header active="about" uid="about" />
        <section style={css("max-width: 1240px; margin: 0 auto; padding: 28px 32px 0")}>
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; padding-bottom: 22px; border-bottom: 2px solid #24457A")}>
            <div style={css("min-width: 0")}>
              <h1 style={css(`margin: 0; ${HAHMLET} font-size: clamp(38px, 4.4vw, 54px); line-height: 1.1; letter-spacing: -0.5px; color: #24457A`)}>About Mashi</h1>
              <p style={css("margin: 12px 0 0; font-size: 17px; line-height: 1.6; color: #454545; max-width: 620px")}>Who we are, what our labels can and can’t promise, and how to reach us.</p>
            </div>
            <div role="tablist" aria-label="About sections" style={css(`display: flex; flex-wrap: wrap; gap: 4px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 20px; padding: 6px; box-shadow: ${SHADOW}`)}>
              {TABS.map(([id, label]) => {
                const on = id === tab;
                return (
                  <button key={id} type="button" role="tab" onClick={() => setTab(id)} aria-selected={on} style={css(`font-family: inherit; font-size: 15px; font-weight: ${on ? 700 : 500}; min-height: 48px; padding: 0 22px; border: 0; border-radius: 14px; cursor: pointer; background: ${on ? "#24457A" : "transparent"}; color: ${on ? "#FFFFFF" : "#24457A"}`)}>{label}</button>
                );
              })}
            </div>
          </div>
        </section>

        <div style={css("max-width: 1240px; margin: 0 auto; padding: 32px 32px 64px")}>
          <div style={css("min-width: 0; max-width: 980px")}>
            {tab === "about" && (
              <section id="about-us" aria-labelledby="h-about">
                <h2 id="h-about" style={css(H2)}>About us</h2>
                <div style={css(`margin-top: 18px; position: relative; overflow: hidden; border-radius: 26px; border: 1px solid #FFFFFF; box-shadow: ${SHADOW}; background: linear-gradient(135deg, #FFF0C7, #FFE9DC)`)}>
                  <div style={css("position: relative; padding: 30px 32px")}>
                    <p style={css(`margin: 0; ${HAHMLET} font-size: 26px; line-height: 1.35; color: #24457A; max-width: 640px`)}>We’ve been where you are: scanning menus, translating ingredients and wondering if it’s safe to eat.</p>
                    <p style={css("margin: 14px 0 0; font-size: 16px; line-height: 1.7; color: #454545; max-width: 640px")}>Mashi helps travelers find food in Seoul that fits their dietary needs, from halal and vegetarian to no pork and allergies. Every place shows where its information comes from, so you can decide what you’re comfortable with before you walk in.</p>
                    <p style={css("margin: 12px 0 0; font-size: 14px; color: #5C2D1B")}>The name comes from 맛있다 (masitda), Korean for “delicious”.</p>
                  </div>
                </div>
                <div style={css("margin-top: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px")}>
                  {[
                    { initial: "K", bg: "#FFE9DC", fg: "#24457A", name: "Kaydee", role: "Founder", line: "[One line about why you started Mashi]" },
                    { initial: "[ ]", bg: "#FDE9DF", fg: "#9A3B17", name: "Izzatty", role: "Operations and UX lead", line: "[One line about their role]" },
                  ].map((m) => (
                    <div key={m.name} style={css(`display: flex; gap: 16px; align-items: center; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 20px; box-shadow: ${SHADOW}`)}>
                      <div aria-hidden="true" style={css(`width: 72px; height: 72px; border-radius: 999px; background: ${m.bg}; display: flex; align-items: center; justify-content: center; ${HAHMLET} font-size: 28px; color: ${m.fg}; flex-shrink: 0`)}>{m.initial}</div>
                      <div>
                        <h3 style={css(`margin: 0; ${HAHMLET} font-size: 20px; color: #24457A`)}>{m.name}</h3>
                        <p style={css("margin: 2px 0 0; font-size: 14px; color: #555555")}>{m.role}</p>
                        <p style={css("margin: 6px 0 0; font-size: 14px; line-height: 1.5")}>{m.line}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {tab === "disc" && (
              <section id="disclaimers" aria-labelledby="h-disc">
                <h2 id="h-disc" style={css(H2)}>Dietary disclaimers</h2>
                <p style={css("margin: 8px 0 0; font-size: 16px; line-height: 1.65; color: #454545; max-width: 680px")}>Mashi is a guide to help you choose, not a guarantee. Each place shows one of three labels and the date it was last checked.</p>
                <div style={css("margin-top: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px")}>
                  {DISC.map((d) => (
                    <div key={d.label} style={css(`background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 22px; box-shadow: ${SHADOW}`)}>
                      <span style={css(`font-size: 13px; color: ${d.fg}; background: ${d.bg}; border-radius: 999px; padding: 4px 12px`)}>{d.label}</span>
                      <h3 style={css(`margin: 16px 0 0; ${HAHMLET} font-size: 20px; color: #24457A`)}>{d.title}</h3>
                      <p style={css("margin: 8px 0 0; font-size: 14.5px; line-height: 1.6; color: #454545")}>{d.text}</p>
                    </div>
                  ))}
                </div>
                <div style={css("margin-top: 20px; background: #FFF6EC; border-radius: 26px; padding: 26px 28px")}>
                  <h3 style={css(`margin: 0; ${HAHMLET} font-size: 22px; color: #24457A`)}>What we can’t promise</h3>
                  <ul style={css("margin: 12px 0 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; font-size: 15px; line-height: 1.6; color: #454545")}>
                    {CANT.map(([b, t]) => (
                      <li key={b}><b style={{ color: "#222222" }}>{b}</b> {t}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {tab === "fb" && (
              <section id="feedback" aria-labelledby="h-fb">
                <h2 id="h-fb" style={css(H2)}>Feedback</h2>
                <p style={css("margin: 8px 0 0; font-size: 16px; line-height: 1.65; color: #454545; max-width: 680px")}>Spotted a wrong label or know a great place? Tell us and our team will check it.</p>
                <form onSubmit={(e) => e.preventDefault()} style={css(`margin-top: 20px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 26px 28px; box-shadow: ${SHADOW}; display: flex; flex-direction: column; gap: 18px`)}>
                  <div role="group" aria-labelledby="fb-type" style={css("display: flex; flex-direction: column; gap: 10px")}>
                    <span id="fb-type" style={css("font-size: 14px; font-weight: 500; color: #222222")}>What’s it about?</span>
                    <div style={css("display: flex; flex-wrap: wrap; gap: 8px")}>
                      {TYPES.map((t) => {
                        const on = t.id === type;
                        return (
                          <button key={t.id} type="button" onClick={() => setType(t.id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 14px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#24457A" : "#D9D2CA"}; background: ${on ? "#24457A" : "#FFFFFF"}; color: ${on ? "#FFFFFF" : "#24457A"}`)}>{t.label}</button>
                        );
                      })}
                    </div>
                  </div>
                  <div style={css("display: flex; flex-wrap: wrap; gap: 16px")}>
                    <div style={css("flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 6px")}>
                      <label htmlFor="fb-place" style={css("font-size: 14px; font-weight: 500")}>Place name (optional)</label>
                      <input id="fb-place" type="text" placeholder="e.g. EID Halal Korean Food" style={css(INPUT)} />
                    </div>
                    <div style={css("flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 6px")}>
                      <label htmlFor="fb-email" style={css("font-size: 14px; font-weight: 500")}>Your email (optional)</label>
                      <input id="fb-email" type="email" placeholder="So we can reply" style={css(INPUT)} />
                    </div>
                  </div>
                  <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                    <label htmlFor="fb-msg" style={css("font-size: 14px; font-weight: 500")}>{cur.msg}</label>
                    <textarea id="fb-msg" rows={5} placeholder={cur.hint} style={css("box-sizing: border-box; border: 1px solid #E3DCD4; border-radius: 16px; padding: 14px 16px; font-family: inherit; font-size: 15px; line-height: 1.5; resize: vertical; background: #FFFFFF")} />
                  </div>
                  <button type="submit" style={css("align-self: flex-start; height: 52px; padding: 0 28px; border: 0; border-radius: 999px; background: #E65A28; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer")}>Send feedback</button>
                </form>
              </section>
            )}

            {tab === "contact" && (
              <section id="contact" aria-labelledby="h-contact">
                <h2 id="h-contact" style={css(H2)}>Contact</h2>
                <p style={css("margin: 8px 0 0; font-size: 16px; line-height: 1.65; color: #454545; max-width: 680px")}>We usually reply within [X] working days.</p>
                <div style={css("margin-top: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px")}>
                  {CONTACTS.map((c) => (
                    <a key={c.title} href={`mailto:${c.mail}`} style={css(`display: flex; flex-direction: column; gap: 8px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 22px; text-decoration: none; color: #222222; box-shadow: ${SHADOW}`)}>
                      <span aria-hidden="true" style={css(`width: 48px; height: 48px; border-radius: 16px; background: ${c.bg}; display: flex; align-items: center; justify-content: center`)}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
                      </span>
                      <span style={css(`${HAHMLET} font-size: 20px; color: #24457A`)}>{c.title}</span>
                      <span style={css("font-size: 14.5px; color: #454545")}>{c.mail}</span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
