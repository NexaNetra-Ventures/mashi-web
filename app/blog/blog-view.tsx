"use client";

import { useState } from "react";
import { css, HAHMLET } from "@/lib/css";
import { AREA_PHOTOS } from "@/lib/data";
import { EmailForm } from "../_components/email-form";
import { Footer } from "../_components/footer";
import { Header } from "../_components/header";
import { Photo } from "../_components/photo";

const CATS = [
  { id: "howto", label: "How-to guides", ko: "팁", desc: "Menus, phrases and getting around, step by step.", fg: "#24457A", tbg: "#E6ECF7" },
  { id: "muslim", label: "Muslim-friendly", ko: "할랄", desc: "Halal food, prayer rooms and planning around salah.", fg: "#9A3B17", tbg: "#FDE9DF" },
  { id: "local", label: "Local insights", ko: "로컬", desc: "Markets, food streets and what Seoulites actually eat.", fg: "#5C2D1B", tbg: "#F3EAD8" },
];
type Post = { cat: string; title: string; excerpt: string; ko?: string; bg?: string; img?: string };
const POSTS: Post[] = [
  { cat: "howto", title: "How to spot hidden pork on a Korean menu", excerpt: "The words to look for, and the dishes that usually have it.", ko: "돼지", bg: "#FDE9DF" },
  { cat: "muslim", title: "Halal and no-pork options near Myeongdong", excerpt: "Places a short walk from the station, with how each one was checked.", img: "myeongdong" },
  { cat: "local", title: "Eating your way through Namdaemun Market", excerpt: "What to try, what to ask, and the stalls that open early.", img: "namdaemun" },
  { cat: "howto", title: "Asking about broth and sauce, in five Korean phrases", excerpt: "Short phrases to show staff, with how to say them.", ko: "육수", bg: "#E6ECF7" },
  { cat: "muslim", title: "Finding prayer rooms while you sightsee", excerpt: "How to find a quiet place to pray in malls, stations and airports.", ko: "기도실", bg: "#D4F0DF" },
  { cat: "local", title: "Late-night food streets in Hongdae", excerpt: "Where the area eats after 10 pm, and what fits your diet.", img: "hongdae" },
  { cat: "howto", title: "Using subway exits to find a restaurant", excerpt: "Why Koreans give directions by exit number, and how to use it.", ko: "출구", bg: "#FFF0C7" },
  { cat: "local", title: "Temple food: why vegans love it", excerpt: "Plant-based Buddhist cooking with no garlic or onion.", ko: "사찰", bg: "#F3EAD8" },
];
const catById = (id: string) => CATS.find((c) => c.id === id)!;
const SHADOW = "0 14px 34px rgba(36,69,122,0.12)";

export function BlogView() {
  const [cat, setCat] = useState("all");
  const posts = POSTS.filter((p) => cat === "all" || p.cat === cat);
  const mosque = AREA_PHOTOS.itaewon;
  return (
    <div className="mashi">
      <div style={css("background: linear-gradient(180deg, #FFF6EC 0%, #FFFFFF 100%)")}>
        <Header active="blog" uid="blog" />
        <section style={css("max-width: 100%; margin: 0 auto; padding: 28px 32px 0")}>
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; padding-bottom: 22px; border-bottom: 2px solid #24457A")}>
            <div style={css("min-width: 0")}>
              <h1 style={css(`margin: 0; ${HAHMLET} font-size: clamp(38px, 4.4vw, 54px); line-height: 1.1; letter-spacing: -0.5px; color: #24457A`)}>The Mashi blog</h1>
              <p style={css("margin: 12px 0 0; font-size: 17px; line-height: 1.6; color: #454545; max-width: 620px")}>How-to guides, Muslim-friendly tips and local insights for eating well in Seoul.</p>
            </div>
            <div role="tablist" aria-label="Blog categories" style={css(`display: flex; flex-wrap: wrap; gap: 4px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 20px; padding: 6px; box-shadow: ${SHADOW}`)}>
              {[{ id: "all", label: "All" }, ...CATS].map((c) => {
                const on = c.id === cat;
                return (
                  <button key={c.id} type="button" role="tab" onClick={() => setCat(c.id)} aria-selected={on} style={css(`font-family: inherit; font-size: 15px; font-weight: ${on ? 700 : 500}; min-height: 48px; padding: 0 22px; border: 0; border-radius: 14px; cursor: pointer; background: ${on ? "#24457A" : "transparent"}; color: ${on ? "#FFFFFF" : "#24457A"}`)}>{c.label}</button>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="cat-title" style={css("max-width: 100%; margin: 0 auto; padding: 8px 32px 24px")}>
          <h2 id="cat-title" style={css(`margin: 0; ${HAHMLET} font-size: 26px; color: #24457A`)}>Browse by category</h2>
          <div style={css("margin-top: 16px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px")}>
            {CATS.map((c) => {
              const on = c.id === cat;
              const n = POSTS.filter((p) => p.cat === c.id).length;
              return (
                <button key={c.id} type="button" onClick={() => setCat(on ? "all" : c.id)} aria-pressed={on} style={css(`display: flex; align-items: center; gap: 16px; padding: 18px 20px; border-radius: 26px; cursor: pointer; font-family: inherit; background: #FFFFFF; border: 2px solid ${on ? "#E65A28" : "#FFFFFF"}; box-shadow: ${on ? "0 16px 36px rgba(230,90,40,0.22)" : SHADOW}`)}>
                  <span aria-hidden="true" style={css(`width: 72px; height: 72px; border-radius: 22px; background: ${c.tbg}; color: ${c.fg}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; ${HAHMLET} font-size: 20px`)}>{c.ko}</span>
                  <span style={css("display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0")}>
                    <span style={css(`${HAHMLET} font-size: 22px; color: #24457A`)}>{c.label}</span>
                    <span style={css("font-size: 14px; line-height: 1.5; color: #454545; text-align: left")}>{c.desc}</span>
                    <span style={css("font-size: 13px; color: #9A3B17")}>{n} {n === 1 ? "guide" : "guides"}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {(cat === "all" || cat === "muslim") && (
          <section aria-label="Featured story" style={css("max-width: 100%; margin: 0 auto; padding: 16px 32px 8px")}>
            <a href="#" style={css(`position: relative; display: flex; flex-wrap: wrap; overflow: hidden; border-radius: 26px; text-decoration: none; color: #222222; border: 1px solid #FFFFFF; box-shadow: ${SHADOW}; background: rgba(255,246,236,0.78)`)}>
              <div style={css("position: relative; flex: 1 1 480px; min-width: 0; padding: 18px")}>
                <Photo alt={mosque.alt} tint={mosque.tint} style="width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 18px; display: block" />
              </div>
              <div style={css("position: relative; flex: 1 1 380px; min-width: 0; padding: 28px 32px; display: flex; flex-direction: column; justify-content: center; gap: 12px")}>
                <span style={css("align-self: flex-start; font-size: 13px; color: #9A3B17; background: #FFFFFF; border-radius: 999px; padding: 4px 12px")}>Featured · Muslim-friendly</span>
                <span style={css(`${HAHMLET} font-size: clamp(28px, 3vw, 38px); line-height: 1.15; color: #24457A`)}>A halal day in Itaewon, from the mosque to dessert</span>
                <span style={css("font-size: 16px; line-height: 1.6; color: #454545")}>Where to eat, pray and rest around Seoul Central Mosque, planned around the walk up from Itaewon Station.</span>
                <span style={css("margin-top: 6px; align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border-radius: 999px; background: #E65A28; color: #FFFFFF; font-size: 15px; font-weight: 700")}>Read the guide</span>
              </div>
            </a>
          </section>
        )}

        <section aria-labelledby="posts-title" style={css("max-width: 100%; margin: 0 auto; padding: 32px 32px 64px")}>
          <div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px")}>
            <h2 id="posts-title" style={css(`margin: 0; ${HAHMLET} font-size: 38px; color: #24457A`)}>{cat === "all" ? "Latest guides" : catById(cat).label}</h2>
          </div>
          <div style={css("margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px")}>
            {posts.map((p) => {
              const c = catById(p.cat);
              const photo = p.img ? AREA_PHOTOS[p.img] : null;
              return (
                <a key={p.title} href="#" style={css(`display: flex; flex-direction: column; gap: 10px; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 14px 14px 20px; text-decoration: none; color: #222222; box-shadow: ${SHADOW}`)}>
                  {photo ? (
                    <Photo alt={photo.alt} tint={photo.tint} style="width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 18px; display: block" />
                  ) : (
                    <span aria-hidden="true" style={css(`width: 100%; aspect-ratio: 16 / 10; border-radius: 18px; display: flex; align-items: center; justify-content: center; background: ${p.bg ?? "#FFF6EC"}; ${HAHMLET} font-size: 52px; color: #24457A`)}>{p.ko}</span>
                  )}
                  <span style={css(`margin: 4px 6px 0; align-self: flex-start; font-size: 12.5px; border-radius: 999px; padding: 3px 11px; color: ${c.fg}; background: ${c.tbg}`)}>{c.label}</span>
                  <span style={css(`margin: 0 6px; ${HAHMLET} font-size: 22px; line-height: 1.25; color: #24457A`)}>{p.title}</span>
                  <span style={css("margin: 0 6px; font-size: 14.5px; line-height: 1.55; color: #454545")}>{p.excerpt}</span>
                </a>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="news-title" style={css("background: #FFF6EC")}>
          <div style={css("max-width: 100%; margin: 0 auto; padding: 48px 32px; display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: center; justify-content: space-between")}>
            <div style={css("flex: 1 1 380px; min-width: 0")}>
              <h2 id="news-title" style={css(`margin: 0; ${HAHMLET} font-size: 30px; color: #24457A`)}>New guides in your inbox</h2>
              <p style={css("margin: 6px 0 0; font-size: 15px; color: #454545")}>One email when a new guide is out. No spam.</p>
            </div>
            <div style={css("flex: 1 1 420px; min-width: 0")}>
              <EmailForm
                id="email-blog"
                formStyle="display: flex; flex-wrap: wrap; gap: 8px"
                inputStyle="flex: 1 1 220px; min-width: 0; height: 52px; box-sizing: border-box; border: 1px solid #FFFFFF; border-radius: 16px; padding: 0 16px; font-family: inherit; font-size: 15px; background: #FFFFFF; box-shadow: 0 6px 20px rgba(92,45,27,0.06)"
                buttonStyle="height: 52px; padding: 0 24px; border: 0; border-radius: 16px; background: #E65A28; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"
                button="Subscribe"
                thanks="Thanks! We’ll email you when a new guide is out."
                thanksStyle="color: #24457A"
              />
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
