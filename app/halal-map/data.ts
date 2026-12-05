export type Label = "Halal certified" | "Muslim-friendly" | "Prayer space";

export type Spot = { name: string; kind: string; label: Label };

export type District = {
  id: string;
  kr: string;
  en: string;
  grid: string; // tailwind grid placement (desktop)
  tint: string;
  spots: Spot[];
  blurb?: string;
};

// Itaewon spots come from the design draft. Verify each one before launch.
// Districts with no spots yet show "Soon".
export const districts: District[] = [
  { id: "hongdae", kr: "홍대", en: "Hongdae", grid: "lg:col-start-1 lg:row-start-1 lg:row-span-2", tint: "bg-[#E1FFE8]", spots: [] },
  { id: "insadong", kr: "인사동", en: "Insadong", grid: "lg:col-start-2 lg:row-start-1", tint: "bg-[#FFFBEB]", spots: [] },
  { id: "dongdaemun", kr: "동대문", en: "Dongdaemun", grid: "lg:col-start-3 lg:row-start-1 lg:row-span-2", tint: "bg-[#E1FFE8]", spots: [] },
  { id: "myeongdong", kr: "명동", en: "Myeongdong", grid: "lg:col-start-2 lg:row-start-2", tint: "bg-[#FFFBEB]", spots: [] },
  { id: "sinchon", kr: "신촌", en: "Sinchon", grid: "lg:col-start-1 lg:row-start-3", tint: "bg-[#FFFBEB]", spots: [] },
  {
    id: "itaewon",
    kr: "이태원",
    en: "Itaewon",
    grid: "lg:col-start-2 lg:row-start-3",
    tint: "bg-[#E1FFE8]",
    blurb: "Seoul Central Mosque is uphill from Itaewon Station. The streets around it have the most halal food in Korea.",
    spots: [
      { name: "EID Halal Korean Food", kind: "Korean home cooking", label: "Halal certified" },
      { name: "Makan Halal", kind: "Korean, fried chicken", label: "Halal certified" },
      { name: "Kervan", kind: "Turkish", label: "Halal certified" },
      { name: "Murree Muslim Food", kind: "Pakistani and Korean", label: "Muslim-friendly" },
      { name: "Seoul Central Mosque", kind: "Prayer hall", label: "Prayer space" },
    ],
  },
  { id: "seongsu", kr: "성수", en: "Seongsu", grid: "lg:col-start-3 lg:row-start-3", tint: "bg-[#FFFBEB]", spots: [] },
  { id: "yeouido", kr: "여의도", en: "Yeouido", grid: "lg:col-start-1 lg:row-start-5", tint: "bg-[#FFFBEB]", spots: [] },
  { id: "gangnam", kr: "강남", en: "Gangnam", grid: "lg:col-start-2 lg:row-start-5", tint: "bg-[#E1FFE8]", spots: [] },
  { id: "jamsil", kr: "잠실", en: "Jamsil", grid: "lg:col-start-3 lg:row-start-5", tint: "bg-[#FFFBEB]", spots: [] },
];

export const labelStyle: Record<Label, string> = {
  "Halal certified": "bg-[#E1FFE8] text-[#10471E]",
  "Muslim-friendly": "bg-[#FFFBEB] text-[#10471E] ring-1 ring-[#10471E]/20",
  "Prayer space": "bg-[#10471E] text-white",
};
