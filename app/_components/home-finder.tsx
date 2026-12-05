"use client";

import { useState } from "react";
import { css } from "@/lib/css";
import { AREAS, DIETS, SPOTS, dietName } from "@/lib/data";
import { AreaTile } from "./area-tile";
import { Mark } from "./logo";

// On the landing page the Sinchon tile uses a warmer tint than the areas page.
const HOME_AREAS = AREAS.map((a) => (a.id === "sinchon" ? { ...a, bg: "#FFE9DC" } : a));

export function HomeFinder() {
  const [diet, setDiet] = useState("halal");
  const [areaId, setAreaId] = useState("itaewon");
  const label = dietName(diet);
  const match = (id: string) => SPOTS.filter((s) => s.area === id && s.diets.includes(diet));
  const cur = HOME_AREAS.find((a) => a.id === areaId)!;
  const found = match(areaId);

  return (
    <div style={css("position: relative; flex: 1 1 520px; min-width: 0; background: rgba(255,255,255,0.92); border: 1px solid #FFFFFF; border-radius: 30px; padding: 20px; box-shadow: 0 24px 60px rgba(36,69,122,0.16)")}>
      <div role="group" aria-label="Dietary need" style={css("display: flex; flex-wrap: wrap; gap: 6px")}>
        {DIETS.map(([id, name]) => {
          const on = id === diet;
          return (
            <button key={id} type="button" onClick={() => setDiet(id)} aria-pressed={on} style={css(`font-family: inherit; font-size: 14px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; border: 1px solid ${on ? "#24457A" : "#FFFFFF"}; background: ${on ? "#24457A" : "#FFFFFF"}; color: ${on ? "#FFFFFF" : "#24457A"}; box-shadow: 0 6px 16px rgba(36,69,122,0.10)`)}>{name}</button>
          );
        })}
      </div>
      <div style={css("margin-top: 14px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: 6rem 6rem 6rem 2rem 6.5rem 6.5rem; gap: 8px")}>
        {HOME_AREAS.map((a) => (
          <AreaTile key={a.id} area={a} size="sm" count={match(a.id).length} selected={a.id === areaId} dietLabel={label} onPick={() => setAreaId(a.id)} />
        ))}
        <div aria-hidden="true" style={css("grid-column: 5 / 7; grid-row: 1 / 3; z-index: 1; pointer-events: none; display: flex; align-items: center; justify-content: flex-end; padding-right: 10px")}>
          <div style={{ filter: "drop-shadow(0 10px 14px rgba(92,45,27,0.22))" }}>
            <Mark width={96} uid="pin" letter />
          </div>
        </div>
        <div style={css("grid-column: 1 / -1; grid-row: 4; background: #DDF1F5; border-radius: 999px; display: flex; align-items: center; justify-content: center; gap: 8px; color: #23606D")}>
          <span style={css("font-family: var(--font-hahmlet), serif; font-weight: 700; font-size: 15px")}>한강</span>
          <span style={css("font-size: 12px")}>Han River</span>
        </div>
      </div>
      <div style={css("margin-top: 14px; background: #24457A; color: #FFFFFF; border-radius: 20px; padding: 16px 18px; box-shadow: 0 12px 26px rgba(36,69,122,0.22)")}>
        <p style={css("margin: 0; font-size: 15px")}>
          <span style={css("font-family: var(--font-hahmlet), serif; font-weight: 700; font-size: 18px")}>{cur.ko}</span> {cur.en}:{" "}
          {found.length ? `${found.length} ${label.toLowerCase()}${found.length === 1 ? " spot" : " spots"}` : `no ${label.toLowerCase()} spots listed yet`}
        </p>
        <p style={css("margin: 4px 0 0; font-size: 13.5px; color: #E6ECF7; line-height: 1.5")}>
          {found.length ? found.map((s) => s.name).join(", ") : "Know a good one? Suggest a place and we’ll check it."}
        </p>
      </div>
    </div>
  );
}
