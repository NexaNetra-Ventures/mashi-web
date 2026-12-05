import type { CSSProperties } from "react";

/** Turns a CSS declaration string ("display:flex; gap:8px") into a React style object. */
export function css(input: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of input.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = value;
  }
  return out as CSSProperties;
}

export const HAHMLET = "font-family: var(--font-hahmlet), serif; font-weight: 700;";
export const SOFT_SHADOW = "0 14px 34px rgba(36,69,122,0.12)";
export const SR_ONLY = "position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)";
