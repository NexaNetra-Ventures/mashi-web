"use client";

import { useState } from "react";
import { css } from "@/lib/css";

const FAQ: [string, string][] = [
  ["Is Mashi only for halal food?", "No. You can filter for halal, vegetarian, vegan, no pork and common allergies, and save the needs that apply to you."],
  ["How do you verify dietary information?", "Each place shows where its information comes from: an official certificate, a check with the owner by our local team, or reports from other travelers. We show the date of the last check."],
  ["Can I trust reviews from other users?", "Reviews are grouped by dietary need, so you see what people with your needs said. Places with conflicting reports are flagged for our team to check again."],
  ["Do I need to be in Korea to use it?", "No. You can plan meals by neighborhood before your trip and save places for later."],
  ["Is it free?", "Yes, finding and saving places is free."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div style={css("margin-top: 20px; display: flex; flex-direction: column")}>
      {FAQ.map(([q, a], i) => {
        const isOpen = i === open;
        return (
          <div key={q} style={css("border-bottom: 1px solid #E8E8E8")}>
            <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} style={css("width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0; background: none; border: 0; cursor: pointer; text-align: left; font-family: inherit; font-size: 17px; font-weight: 700; color: #222222")}>
              <span>{q}</span>
              <span aria-hidden="true" style={css(`width: 32px; height: 32px; border-radius: 999px; border: 1.5px solid #24457A; color: #24457A; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; transition: transform 160ms; transform: rotate(${isOpen ? 45 : 0}deg)`)}>+</span>
            </button>
            {isOpen && <p style={css("margin: 0 0 20px; font-size: 15.5px; line-height: 1.65; color: #454545; max-width: 680px")}>{a}</p>}
          </div>
        );
      })}
    </div>
  );
}
