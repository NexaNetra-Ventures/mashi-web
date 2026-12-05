"use client";

import { useState } from "react";
import { css } from "@/lib/css";

const DISHES = [
  { id: "bbq", en: "Korean BBQ", ko: "고기구이", note: "Pork belly is the default at most grills. Ask before you sit down, and look for places that grill beef, chicken or lamb only.", phrase: "돼지고기 들어가요?", roman: "dwaejigogi deureogayo?", meaning: "Does this have pork in it?" },
  { id: "bibim", en: "Bibimbap", ko: "비빔밥", note: "Easy to make meat-free. The beef and the fried egg are usually added on top, so you can ask to leave them out.", phrase: "고기 빼 주세요.", roman: "gogi ppae juseyo.", meaning: "No meat, please." },
  { id: "chicken", en: "Fried chicken", ko: "치킨", note: "Many sauces use cooking wine, and some shops fry everything in the same oil. Ask if alcohol is a concern for you.", phrase: "소스에 술 들어가요?", roman: "soseue sul deureogayo?", meaning: "Is there alcohol in the sauce?" },
  { id: "tteok", en: "Tteokbokki", ko: "떡볶이", note: "Looks vegetarian, but the broth is often made with anchovy and the fish cake is fish.", phrase: "육수에 멸치 들어가요?", roman: "yuksue myeolchi deureogayo?", meaning: "Is the broth made with anchovy?" },
  { id: "temple", en: "Temple food", ko: "사찰음식", note: "Buddhist temple cooking is plant-based and leaves out garlic and onion, which makes it one of the safest choices for vegans.", phrase: "이거 비건이에요?", roman: "igeo bigeonieyo?", meaning: "Is this vegan?" },
];

function DishIcon({ id }: { id: string }) {
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
      {id === "bbq" && (<><ellipse cx="24" cy="27" rx="18" ry="13" fill="#5C2D1B" /><ellipse cx="24" cy="25" rx="15" ry="10" fill="#7A3524" /><path d="M11 25h26M13 20.5h22M13 29.5h22" stroke="#B84E33" strokeWidth="1.6" /><rect x="15" y="18" width="8" height="5" rx="2" fill="#F5D2BA" transform="rotate(-12 19 20)" /><rect x="25" y="23" width="9" height="5" rx="2" fill="#F2A27E" transform="rotate(10 29 25)" /><rect x="17" y="27" width="7" height="4.5" rx="2" fill="#F2A27E" /></>)}
      {id === "bibim" && (<><path d="M6 22h36c0 10-8 17-18 17S6 32 6 22z" fill="#5C2D1B" /><ellipse cx="24" cy="22" rx="18" ry="6" fill="#FFF6EC" /><path d="M10 22c3-3 6-4 9-4l-2 5z" fill="#7BB661" /><path d="M38 22c-3-3-6-4-9-4l2 5z" fill="#E65A28" /><path d="M20 17c2-2 6-2 8 0l-1 4h-6z" fill="#F5B940" /><circle cx="24" cy="22.5" r="3.2" fill="#FFFFFF" /><circle cx="24" cy="22.5" r="1.6" fill="#F5B940" /><path d="M14 25l3-1M31 24l3 1" stroke="#B84E33" strokeWidth="2" strokeLinecap="round" /></>)}
      {id === "chicken" && (<><path d="M29 7c8 0 12 7 10 14-2 7-10 10-15 7-4-3-5-9-3-14 2-4 5-7 8-7z" fill="#D9822B" /><path d="M27 11c4-1 7 1 8 4" stroke="#F5B940" strokeWidth="2" fill="none" strokeLinecap="round" /><path d="M22 27l-8 8" stroke="#E2C2A8" strokeWidth="6.6" strokeLinecap="round" /><circle cx="11.5" cy="34.5" r="3.6" fill="#E2C2A8" /><circle cx="14.5" cy="37.5" r="3.6" fill="#E2C2A8" /><path d="M22 27l-8 8" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" /><circle cx="11.5" cy="34.5" r="2.8" fill="#FFFFFF" /><circle cx="14.5" cy="37.5" r="2.8" fill="#FFFFFF" /></>)}
      {id === "tteok" && (<><ellipse cx="24" cy="30" rx="19" ry="9" fill="#FBF2E4" /><ellipse cx="24" cy="29" rx="15" ry="6.5" fill="#D9432B" /><rect x="12" y="23" width="12" height="5" rx="2.5" fill="#F5D2BA" transform="rotate(-18 18 25)" /><rect x="22" y="25" width="13" height="5" rx="2.5" fill="#F5D2BA" transform="rotate(14 28 27)" /><rect x="17" y="29" width="11" height="5" rx="2.5" fill="#F5D2BA" /><path d="M30 22c2 0 3 1 3 3" stroke="#7BB661" strokeWidth="2" fill="none" strokeLinecap="round" /></>)}
      {id === "temple" && (<><path d="M7 24h34c0 9-8 15-17 15S7 33 7 24z" fill="#7A3524" /><ellipse cx="24" cy="24" rx="17" ry="5" fill="#FFF6EC" /><path d="M24 22c-2-7 2-13 10-15 1 8-3 13-10 15z" fill="#7BB661" /><path d="M24 22c3-5 6-8 9-12" stroke="#4E8A3B" strokeWidth="1.4" fill="none" /><path d="M20 22c-4-3-6-7-5-11 4 1 6 5 5 11z" fill="#A6CF8A" /></>)}
    </svg>
  );
}

export function DishPicker() {
  const [id, setId] = useState("bbq");
  const dish = DISHES.find((d) => d.id === id)!;
  return (
    <>
      <div role="group" aria-label="Dishes" style={css("margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 20px")}>
        {DISHES.map((d) => {
          const on = d.id === id;
          return (
            <button key={d.id} type="button" onClick={() => setId(d.id)} aria-pressed={on} style={css(`display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px 14px 18px; border-radius: 26px; cursor: pointer; text-align: center; font-family: inherit; background: #FFFFFF; border: 2px solid ${on ? "#E65A28" : "#FFFFFF"}; box-shadow: ${on ? "0 16px 36px rgba(230,90,40,0.22)" : "0 14px 34px rgba(36,69,122,0.10)"}`)}>
              <span aria-hidden="true" style={css("width: 76px; height: 76px; border-radius: 999px; background: #FFF6EC; display: flex; align-items: center; justify-content: center; flex-shrink: 0")}>
                <DishIcon id={d.id} />
              </span>
              <span style={css("display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 0")}>
                <span style={css("font-family: var(--font-hahmlet), serif; font-size: 19px; font-weight: 700; color: #24457A")}>{d.en}</span>
                <span lang="ko" style={css("font-size: 14px; color: #555555")}>{d.ko}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div style={css("margin-top: 20px; display: flex; flex-wrap: wrap; gap: 20px; align-items: stretch")}>
        <div style={css("flex: 1 1 420px; min-width: 0; background: #FFFFFF; border: 1px solid #FFFFFF; border-radius: 26px; padding: 26px 28px; box-shadow: 0 14px 34px rgba(36,69,122,0.12)")}>
          <p style={css("margin: 0; font-family: var(--font-hahmlet), serif; font-size: 22px; font-weight: 700; color: #24457A")}>Before you order {dish.en}</p>
          <p style={css("margin: 8px 0 0; font-size: 16px; line-height: 1.65; color: #222222; max-width: 560px")}>{dish.note}</p>
        </div>
        <div style={css("flex: 1 1 380px; min-width: 0; background: #C94F24; border: 1px solid #FFFFFF; border-radius: 26px; padding: 26px 28px; box-sizing: border-box; box-shadow: 0 16px 36px rgba(230,90,40,0.22); color: #FFFFFF")}>
          <span style={css("display: inline-block; font-size: 13px; color: #9A3B17; background: #FFFFFF; border-radius: 999px; padding: 4px 12px")}>Show this to staff</span>
          <p lang="ko" style={css("margin: 14px 0 0; font-family: var(--font-hahmlet), serif; font-weight: 700; font-size: 34px; line-height: 1.25; color: #FFFFFF")}>{dish.phrase}</p>
          <p style={css("margin: 6px 0 0; font-size: 14px; color: #FFFFFF; opacity: 0.92")}>{dish.roman}</p>
          <p style={css("margin: 2px 0 0; font-size: 15px; color: #FFFFFF")}>{dish.meaning}</p>
        </div>
      </div>
    </>
  );
}
