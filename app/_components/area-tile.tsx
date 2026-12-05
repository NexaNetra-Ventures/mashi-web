import Link from "next/link";
import { css } from "@/lib/css";
import { Area, LINES } from "@/lib/data";
import { AreaIcon } from "./area-icon";

export const badge = (line: string, size: number) =>
  `display: inline-flex; align-items: center; justify-content: center; width: ${size}px; height: ${size}px; border-radius: 999px; background: ${LINES[line]}; color: #FFFFFF; font-size: ${Math.round(size * 0.58)}px; font-weight: 700; font-family: sans-serif; flex-shrink: 0`;

type Props = { area: Area; count: number; selected: boolean; dietLabel: string; size: "sm" | "lg"; onPick: () => void };

/** One neighborhood tile on the Seoul map. Itaewon links to its page, the rest select the area. */
export function AreaTile({ area: a, count: n, selected: sel, dietLabel, size, onPick }: Props) {
  const lg = size === "lg";
  const base = lg
    ? `grid-column: ${a.col}; grid-row: ${a.row}; background: ${a.bg}; border: 0; border-radius: 24px; padding: 12px 14px; display: flex; flex-direction: column; justify-content: space-between; text-align: left; cursor: pointer; font-family: inherit; color: #222222; position: relative; transition: transform 160ms, box-shadow 160ms; opacity: ${n || sel ? 1 : 0.55}; transform: translateY(${sel ? -3 : 0}px); box-shadow: ${sel ? "inset 0 0 0 3px #E65A28, 0 18px 34px rgba(230,90,40,0.24)" : n ? "0 8px 20px rgba(36,69,122,0.10)" : "none"}`
    : `grid-column: ${a.col}; grid-row: ${a.row}; background: ${a.bg}; border: 0; border-radius: 18px; padding: 8px 10px; display: flex; flex-direction: column; justify-content: space-between; text-align: left; cursor: pointer; font-family: inherit; color: #222222; opacity: ${n || sel ? 1 : 0.55}; transform: translateY(${sel ? -2 : 0}px); box-shadow: ${sel ? "inset 0 0 0 3px #E65A28, 0 14px 28px rgba(230,90,40,0.24)" : n ? "0 6px 16px rgba(36,69,122,0.10)" : "none"}`;
  const countStyle = lg
    ? `display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; border-radius: 999px; padding: 4px 10px; white-space: nowrap; background: ${n ? "#FFFFFF" : "rgba(255,255,255,0.6)"}; color: ${n ? "#9A3B17" : "#555555"}${n ? "; box-shadow: 0 4px 10px rgba(36,69,122,0.10)" : ""}`
    : `display: inline-flex; align-items: center; gap: 5px; align-self: flex-start; font-size: 11.5px; font-weight: 500; border-radius: 999px; padding: 3px 9px; white-space: nowrap; background: ${n ? "#FFFFFF" : "rgba(255,255,255,0.6)"}; color: ${n ? "#9A3B17" : "#555555"}`;
  const label = n ? `${n} ${n === 1 ? "spot" : "spots"}` : "Soon";
  const aria = `${a.en}, ${n ? `${n} ${dietLabel} spots` : "none yet"}`;

  const inner = (
    <>
      <span style={css("display: flex; justify-content: space-between; align-items: flex-start; width: 100%")}>
        <span aria-hidden="true" style={css(lg ? "width: 52px; height: 52px; border-radius: 16px; background: rgba(255,255,255,0.85); display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 14px rgba(36,69,122,0.10)" : "width: 34px; height: 34px; border-radius: 11px; background: rgba(255,255,255,0.85); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(36,69,122,0.10)")}>
          <span style={{ display: "block", width: lg ? 40 : 26, height: lg ? 40 : 26 }}>
            <AreaIcon icon={a.icon} size={lg ? 40 : 26} />
          </span>
        </span>
        <span aria-hidden="true" style={css(badge(a.line, lg ? 22 : 20))}>{a.line}</span>
      </span>
      <span style={css(`display: flex; align-items: flex-end; justify-content: space-between; width: 100%; gap: ${lg ? "6px" : "4px 6px"}; flex-wrap: wrap`)}>
        <span style={css("display: flex; flex-direction: column; align-items: flex-start; min-width: 0")}>
          <span lang="ko" style={css(`font-family: var(--font-hahmlet), serif; font-weight: 700; font-size: ${lg ? 24 : 20}px; line-height: 1.1; color: #24457A`)}>{a.ko}</span>
          <span style={css(`font-size: ${lg ? 13 : 12}px; color: #454545${lg ? "; line-height: 1.3" : ""}`)}>{a.en}</span>
        </span>
        <span style={css(countStyle)}>
          <span aria-hidden="true" style={css(`width: 6px; height: 6px; border-radius: 999px; background: ${n ? "#E65A28" : "#B9AFA5"}`)} />
          {label}
        </span>
      </span>
    </>
  );

  if (a.id === "itaewon") {
    return (
      <Link href="/areas/itaewon" aria-label={aria} style={{ ...css(base), textDecoration: "none", color: "#222222", boxSizing: "border-box" }}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onPick} aria-pressed={sel} aria-label={aria} style={css(base)}>
      {inner}
    </button>
  );
}
