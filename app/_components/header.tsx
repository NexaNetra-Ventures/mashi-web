"use client";

import Link from "next/link";
import { useState } from "react";
import { css } from "@/lib/css";
import { LogoLockup } from "./logo";

export type NavKey = "home" | "areas" | "blog" | "tourist" | "about";

const NAV: [NavKey, string, string][] = [
  ["home", "Home", "/"],
  ["areas", "Areas", "/areas"],
  ["blog", "Blog", "/blog"],
  ["tourist", "Tourist Centers", "/tourist-centers"],
];

const MENU: { heading: string; items: [string, string][] }[] = [
  { heading: "Trust", items: [["How we verify", "Where each place’s label comes from"], ["Dietary disclaimers", "What we can and can’t promise"]] },
  { heading: "Mashi", items: [["About us", "Who we are and why we built this"], ["Contact", "Questions or partnerships"], ["Feedback", "Report a wrong label or suggest a place"]] },
];

const linkStyle = (active: boolean) =>
  css(`text-decoration: none; color: ${active ? "#C94F24" : "#24457A"}; ${active ? "font-weight: 700;" : ""} border-bottom: 2px solid ${active ? "#E65A28" : "transparent"}; padding-bottom: 3px`);

/** `dropdown` shows the About menu (home and areas pages); otherwise About is a plain link. */
export function Header({ active, dropdown = false, waitlistHref = "/#waitlist", uid = "h1", bg = "" }: { active: NavKey; dropdown?: boolean; waitlistHref?: string; uid?: string; bg?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header style={css(`position: relative; max-width: 100%; margin: 0 auto; padding: 10px 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; ${bg}`)}>
      <Link href="/" aria-label="Mashi home" style={css("display: flex; text-decoration: none")}>
        <LogoLockup uid={uid} markWidth={38} wordWidth={110} />
      </Link>
      <nav aria-label="Main" style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 6px 26px; font-size: 15px")}>
        {NAV.map(([key, label, href]) => (
          <Link key={key} href={href} aria-current={active === key ? "page" : undefined} style={linkStyle(active === key)}>{label}</Link>
        ))}
        {dropdown ? (
          <div style={{ position: "relative" }}>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} style={css("font-family: inherit; font-size: 15px; color: #24457A; background: none; border: 0; padding: 8px 0; cursor: pointer; display: flex; align-items: center; gap: 6px")}>
              <span>About</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#24457A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {open && (
              <div style={css("position: absolute; top: calc(100% + 10px); right: 0; z-index: 5; width: 290px; background: #FFFFFF; border-radius: 18px; box-shadow: 0 16px 40px rgba(36,69,122,0.18); padding: 10px; display: flex; flex-direction: column")}>
                {MENU.map((group, gi) => (
                  <div key={group.heading}>
                    {gi > 0 && <div style={css("height: 1px; background: #E8E8E8; margin: 6px 12px")} />}
                    <p style={css("margin: 4px 12px 2px; font-size: 12px; color: #555555")}>{group.heading}</p>
                    {group.items.map(([t, d]) => (
                      <Link key={t} href="/about" onClick={() => setOpen(false)} style={css("display: block; text-decoration: none; padding: 9px 12px; border-radius: 12px; min-height: 26px")}>
                        <span style={css("display: block; font-size: 15px; font-weight: 500; color: #24457A")}>{t}</span>
                        <span style={css("display: block; font-size: 12.5px; color: #555555; margin-top: 1px")}>{d}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <Link href="/about" aria-current={active === "about" ? "page" : undefined} style={linkStyle(active === "about")}>About</Link>
        )}
        <Link href={waitlistHref} style={css("text-decoration: none; background: #E65A28; color: #FFFFFF; border-radius: 999px; padding: 11px 20px")}>Join the waitlist</Link>
      </nav>
    </header>
  );
}
