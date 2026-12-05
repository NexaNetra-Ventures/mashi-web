"use client";

import { useState } from "react";

const places = [
  { name: "Gangnam", lat: 37.4979, lng: 127.0276 },
  { name: "Hongdae", lat: 37.5563, lng: 126.9236 },
  { name: "Myeongdong", lat: 37.5636, lng: 126.9869 },
  { name: "Itaewon", lat: 37.5345, lng: 126.9946 },
  { name: "Namdaemun", lat: 37.5599, lng: 126.9753 },
];

function nearest(lat: number, lng: number) {
  const d = (p: (typeof places)[number]) => (p.lat - lat) ** 2 + (p.lng - lng) ** 2;
  return places.reduce((a, b) => (d(b) < d(a) ? b : a)).name;
}

export function QuickStart() {
  const [place, setPlace] = useState("Gangnam");
  const [busy, setBusy] = useState(false);

  function locate() {
    if (!navigator.geolocation) return;
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPlace(nearest(pos.coords.latitude, pos.coords.longitude));
        setBusy(false);
      },
      () => setBusy(false),
      { timeout: 8000 },
    );
  }

  return (
    <div className="flex w-full max-w-xl items-center gap-4 rounded-2xl bg-[#34C759] p-4 text-white shadow-lg shadow-[#34C759]/30">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#269B44]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
          <path d="M21 3 3 10.5l7 2.5 2.5 7z" />
        </svg>
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-wide opacity-90">Quick start</p>
        <p className="truncate text-lg font-semibold">Near by me: {place}</p>
      </div>
      <button
        onClick={locate}
        aria-label="Update my location"
        className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/20"
      >
        <svg viewBox="0 0 24 24" className={`h-5 w-5 ${busy ? "animate-spin" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4m2 3v-4h-4" />
        </svg>
      </button>
    </div>
  );
}
