"use client";

import { useMemo, useState } from "react";
import { districts, labelStyle, type Label } from "./data";

const filters = ["All", "Certified", "Muslim-friendly"] as const;
type Filter = (typeof filters)[number];

function matches(f: Filter, l: Label) {
  if (f === "All") return true;
  if (f === "Certified") return l === "Halal certified";
  return l === "Muslim-friendly";
}

export function HalalMap() {
  const [selected, setSelected] = useState("itaewon");
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const district = districts.find((d) => d.id === selected)!;
  const spots = useMemo(() => district.spots.filter((s) => matches(filter, s.label)), [district, filter]);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const hit = districts.find((d) => d.en.toLowerCase().includes(q) || d.kr.includes(q));
    if (hit) setSelected(hit.id);
  }

  return (
    <>
      <form onSubmit={search} className="mt-6 flex max-w-xl gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Neighbourhood, e.g. Myeongdong"
          aria-label="Search neighbourhood"
          className="min-w-0 flex-1 rounded-full border border-[#10471E]/30 bg-white px-5 py-3 text-sm outline-none focus:border-[#269B44]"
        />
        <button className="rounded-full bg-[#269B44] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10471E]">
          Search
        </button>
      </form>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Map */}
        <div className="flex rounded-[28px] bg-white/70 p-3 ring-1 ring-black/5">
          <ul className="grid w-full grid-cols-2 gap-3 lg:grid-cols-3 lg:grid-rows-[repeat(5,minmax(96px,1fr))]">
            {districts.map((d) => {
              const active = d.id === selected;
              return (
                <li key={d.id} className={d.grid}>
                  <button
                    onClick={() => setSelected(d.id)}
                    aria-pressed={active}
                    className={`flex h-full min-h-24 w-full flex-col justify-end rounded-2xl p-4 text-left transition-all ${d.tint} ${
                      active ? "shadow-md ring-2 ring-[#269B44]" : "hover:-translate-y-0.5"
                    }`}
                  >
                    <span className="flex w-full items-start justify-between gap-2">
                      <span>
                        <span className="block font-kr text-lg font-bold leading-tight text-[#10471E]">{d.kr}</span>
                        <span className="text-xs text-[#555555]">{d.en}</span>
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-[#10471E]">
                        {d.spots.length ? `${d.spots.length} spots` : "Soon"}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            <li className="col-span-2 lg:col-span-3 lg:row-start-4">
              <div className="flex h-full min-h-12 items-center justify-center gap-3 rounded-2xl bg-[#E1FFE8] text-sm text-[#10471E]">
                <span className="font-kr font-bold">한강</span>
                <span className="text-xs">Han River</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Detail */}
        <aside className="self-start rounded-[28px] bg-white ring-1 ring-black/5" aria-live="polite">
          <div className="rounded-t-[28px] bg-[#E1FFE8] p-5">
            <h2 className="font-kr text-2xl font-bold text-[#10471E]">
              {district.kr} <span className="font-sans text-base font-medium text-[#555555]">{district.en}</span>
            </h2>
            <p className="mt-2 text-sm text-[#454545]">
              {district.blurb ?? "We are still verifying places in this area. Check back soon."}
            </p>
          </div>
          <div className="p-5">
            <div className="flex gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    filter === f ? "border-[#222222] bg-[#222222] text-white" : "border-[#C9C9C9]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <ul className="mt-4 space-y-3">
              {spots.map((s) => (
                <li key={s.name} className="flex items-center gap-3 rounded-2xl border border-black/10 p-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E1FFE8] font-bold text-[#10471E]">
                    {s.name[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{s.name}</span>
                    <span className="block text-xs text-[#555555]">{s.kind}</span>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${labelStyle[s.label]}`}>
                      {s.label}
                    </span>
                  </span>
                </li>
              ))}
              {!spots.length && <li className="py-6 text-center text-sm text-[#555555]">No spots to show yet.</li>}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
