import type { Metadata } from "next";
import { Logo } from "../logo";
import { QuickStart } from "./quick-start";

export const metadata: Metadata = {
  title: "Discover hidden gems in Seoul — Mashi",
  description: "Pick a Seoul area and find halal, Muslim-friendly and vegan food nearby.",
};

// Replace the gradients with photos of each area when available.
const areas = [
  { en: "Hongdae", kr: "홍대", bg: "from-fuchsia-700 via-purple-800 to-slate-900" },
  { en: "Myeongdong", kr: "명동", bg: "from-orange-500 via-red-700 to-stone-900" },
  { en: "Itaewon", kr: "이태원", bg: "from-sky-600 via-slate-500 to-slate-800" },
  { en: "Namdaemun", kr: "남대문", bg: "from-amber-500 via-orange-700 to-blue-950" },
];

export default function Discover() {
  return (
    <div className="flex min-h-svh flex-col bg-white font-[family-name:var(--font-poppins)] text-[#222222]">
      <div className="bg-gradient-to-b from-[#FFFBEB] to-[#E1FFE8]/60 pb-14">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-10">
          <Logo href="/" className="text-xl" />
          <a href="#" className="rounded-full bg-[#222222]/5 px-5 py-2 text-sm font-medium text-[#555555] transition-colors hover:bg-[#222222]/10">
            sign in
          </a>
        </header>

        <div className="mx-auto w-full max-w-6xl px-5 pt-6 sm:px-10 sm:pt-12">
          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl">
            Discover<br />
            <span className="text-[#269B44]">Hidden Gems</span><br />
            in Seoul
          </h1>
          <p className="mt-5 text-sm text-[#555555] sm:text-base">Mashi: Trusted food discovery</p>
          <div className="mt-8"><QuickStart /></div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-10">
        <h2 className="sr-only">Areas</h2>
        <ul className="-mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.en}>
              <a
                href="#"
                className="group flex flex-col items-center rounded-3xl bg-white p-4 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(52,199,89,0.25)]"
              >
                <div className={`grid aspect-[4/3] w-full place-items-center rounded-2xl bg-gradient-to-br ${a.bg} text-xs text-white/60`}>
                  IMG
                </div>
                <span className="mt-4 text-lg font-semibold">{a.en}</span>
                <span className="text-xs text-[#555555]">{a.kr}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 flex max-w-xl flex-col gap-3 pb-16">
          {["Tourist Center", "Korean Street Food Guide"].map((t) => (
            <a key={t} href="#" className="rounded-xl bg-[#34C759] py-4 text-center font-medium text-white transition-colors hover:bg-[#269B44]">
              {t}
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
