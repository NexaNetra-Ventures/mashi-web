import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "../logo";
import { HalalMap } from "./halal-map";

export const metadata: Metadata = {
  title: "서울 할랄 지도 — Halal map of Seoul | Mashi",
  description: "Pick a Seoul neighbourhood and see halal and Muslim-friendly places, each with a clear label.",
};

const labels = [
  ["Halal certified", "Certified by the Korea Muslim Federation (KMF) or an equivalent body.", "bg-[#E1FFE8]"],
  ["Muslim-friendly", "No certificate, but no pork or alcohol and a halal-aware kitchen. Confirm with the staff.", "bg-[#FFFBEB]"],
  ["Prayer space", "A mosque or prayer room you can use while you eat out.", "bg-[#E1FFE8]"],
];

export default function HalalMapPage() {
  return (
    <div className="min-h-svh bg-gradient-to-b from-[#FFFBEB] to-[#E1FFE8]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo href="/" className="text-lg" />
        <nav className="flex items-center gap-5 text-sm font-medium text-[#222222]">
          <a href="/halal-map" className="font-bold text-[#10471E]">Halal map</a>
          <a href="/discover" className="hidden sm:inline">Discover</a>
          <Link href="/#contact" className="rounded-full border border-[#10471E]/40 px-4 py-1.5">Contact</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <h1 className="font-kr text-5xl font-bold text-[#10471E] sm:text-6xl">서울 할랄 지도</h1>
        <p className="mt-3 text-lg text-[#222222]">Halal food in Seoul, found by the places you already know.</p>
        <p className="mt-1 max-w-xl text-sm text-[#555555]">
          Pick a neighbourhood on the map and see what you can eat nearby, with a clear label for how halal each place is.
        </p>

        <HalalMap />

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-[#10471E]">How we label each place</h2>
          <p className="mt-1 text-sm text-[#555555]">
            Every spot carries one label, so you can decide what you are comfortable with before you walk in.
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {labels.map(([t, b, c]) => (
              <li key={t} className="rounded-2xl bg-white p-5 shadow-sm">
                <span className={`rounded-full px-3 py-1 text-xs font-medium text-[#10471E] ${c}`}>{t}</span>
                <p className="mt-3 text-sm text-[#454545]">{b}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
