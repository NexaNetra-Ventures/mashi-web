export const LINES: Record<string, string> = { "2": "#00A84D", "3": "#EF7C1C", "4": "#00A5DE", "5": "#996CAC", "6": "#CD7C2F" };

export const DIETS: [string, string][] = [
  ["halal", "Halal"],
  ["vegetarian", "Vegetarian"],
  ["vegan", "Vegan"],
  ["nopork", "No pork"],
  ["allergy", "Allergy-friendly"],
];

export type Label = "Certified" | "Owner-confirmed" | "Community-reported";
export const LABEL_STYLE: Record<Label, { fg: string; bg: string }> = {
  Certified: { fg: "#10471E", bg: "#E1FFE8" },
  "Owner-confirmed": { fg: "#9A3B17", bg: "#FDE9DF" },
  "Community-reported": { fg: "#1F4F9A", bg: "#E3ECFA" },
};

export type AreaId = "hongdae" | "insadong" | "dongdaemun" | "myeongdong" | "sinchon" | "itaewon" | "seongsu" | "yeouido" | "gangnam" | "jamsil";

export type Area = {
  id: AreaId;
  ko: string;
  en: string;
  line: string;
  col: string;
  row: string;
  bg: string;
  icon: string;
  tip: string;
  exits: string;
};

export const AREAS: Area[] = [
  { id: "hongdae", ko: "홍대", en: "Hongdae", line: "2", col: "1 / 3", row: "1 / 3", bg: "#FCE3EC", icon: "Note", tip: "Busy after dark, with street food and live music.", exits: "Hongik Univ. Station, exits 8 and 9 are closest to the food streets." },
  { id: "insadong", ko: "인사동", en: "Insadong", line: "3", col: "3 / 5", row: "1", bg: "#F3EAD8", icon: "Hanok", tip: "Tea houses and craft shops. Many temple-food spots are nearby.", exits: "Anguk Station, exit 6." },
  { id: "dongdaemun", ko: "동대문", en: "Dongdaemun", line: "4", col: "5 / 7", row: "1 / 3", bg: "#E7E4F8", icon: "Ddp", tip: "Night markets around DDP stay open late, so plan dinner before you shop.", exits: "Dongdaemun History & Culture Park Station, exit 1." },
  { id: "myeongdong", ko: "명동", en: "Myeongdong", line: "4", col: "3 / 5", row: "2", bg: "#FFF0C7", icon: "Tower", tip: "Most halal spots sit on Myeongdong 8-gil, a short walk from the station.", exits: "Myeong-dong Station, exits 6 and 8." },
  { id: "sinchon", ko: "신촌", en: "Sinchon", line: "2", col: "1 / 3", row: "3", bg: "#E3F1E6", icon: "Gate", tip: "A student area next to Yonsei and Ewha universities.", exits: "Sinchon Station, exit 3." },
  { id: "itaewon", ko: "이태원", en: "Itaewon", line: "6", col: "3 / 5", row: "3", bg: "#D4F0DF", icon: "Mosque", tip: "Seoul Central Mosque is uphill from Itaewon Station. The streets around it have the most halal food in Korea.", exits: "Itaewon Station, exit 3 for the mosque." },
  { id: "seongsu", ko: "성수", en: "Seongsu", line: "2", col: "5 / 7", row: "3", bg: "#F6E0D3", icon: "Brick", tip: "Converted factories, cafés and pop-up stores.", exits: "Seongsu Station, exit 3." },
  { id: "yeouido", ko: "여의도", en: "Yeouido", line: "5", col: "1 / 3", row: "5 / 7", bg: "#E2EEF9", icon: "63", tip: "Hangang Park picnics and The Hyundai Seoul food hall.", exits: "Yeouinaru Station, exit 2 for the park." },
  { id: "gangnam", ko: "강남", en: "Gangnam", line: "2", col: "3 / 5", row: "5 / 7", bg: "#EDE7F6", icon: "City", tip: "Halal BBQ and platters within walking distance of the station.", exits: "Gangnam Station, exits 10 and 11." },
  { id: "jamsil", ko: "잠실", en: "Jamsil", line: "2", col: "5 / 7", row: "5 / 7", bg: "#FDE8DA", icon: "Lotte", tip: "Lotte World and Seokchon Lake. Check the mall food courts.", exits: "Jamsil Station, exit 4." },
];

export type Spot = { name: string; area: AreaId; cuisine: string; blurb?: string; diets: string[]; label: Label };

export const SPOTS: Spot[] = [
  { name: "EID Halal Korean Food", area: "itaewon", cuisine: "Korean home cooking", blurb: "Korean home cooking from a Korean Muslim family, near Seoul Central Mosque.", diets: ["halal", "nopork"], label: "Certified" },
  { name: "Osegyehyang", area: "insadong", cuisine: "Meat-free Korean", blurb: "Meat-free Korean dishes tucked in an Insadong alley.", diets: ["vegetarian", "vegan", "nopork"], label: "Owner-confirmed" },
  { name: "Busan Jib Halal Food", area: "myeongdong", cuisine: "Korean BBQ, samgyetang", blurb: "Korean BBQ and samgyetang on Myeongdong 8-gil.", diets: ["halal", "nopork"], label: "Owner-confirmed" },
  { name: "Yang Good BBQ", area: "gangnam", cuisine: "Halal lamb and beef BBQ", blurb: "A Korean grill with halal lamb and beef, near Gangnam Station.", diets: ["halal", "nopork"], label: "Owner-confirmed" },
  { name: "Balwoo Gongyang", area: "insadong", cuisine: "Temple food", blurb: "Buddhist temple food, fully plant-based, across from Jogyesa Temple.", diets: ["vegetarian", "vegan", "nopork"], label: "Owner-confirmed" },
  { name: "Kervan", area: "itaewon", cuisine: "Turkish", blurb: "Turkish kebabs and desserts a short walk from Itaewon Station.", diets: ["halal", "nopork", "vegetarian"], label: "Certified" },
  { name: "Makan Halal", area: "itaewon", cuisine: "Korean, fried chicken", blurb: "Korean dishes and fried chicken near the mosque.", diets: ["halal", "nopork"], label: "Certified" },
  { name: "Murree Muslim Food", area: "itaewon", cuisine: "Pakistani and Korean", diets: ["halal", "nopork"], label: "Owner-confirmed" },
  { name: "Plant Cafe", area: "itaewon", cuisine: "Vegan bakery and bowls", diets: ["vegan", "vegetarian", "nopork"], label: "Owner-confirmed" },
  { name: "Kampungku", area: "myeongdong", cuisine: "Korean and Malaysian", blurb: "Korean and Malaysian food steps from Myeongdong Station.", diets: ["halal", "nopork"], label: "Owner-confirmed" },
  { name: "Busanjib Hongdae", area: "hongdae", cuisine: "Korean", blurb: "Korean food in the middle of Hongdae.", diets: ["halal", "nopork"], label: "Community-reported" },
  { name: "The Halal Guys", area: "gangnam", cuisine: "Platters", blurb: "Chicken and gyro platters.", diets: ["halal", "nopork"], label: "Community-reported" },
];

export const dietName = (id: string) => DIETS.find((d) => d[0] === id)?.[1] ?? id;

/** Placeholder tints for the area photos (the design's photos are not available as files). */
export const AREA_PHOTOS: Record<string, { alt: string; tint: string }> = {
  hongdae: { alt: "Hongdae street at night, lit by neon signs", tint: "linear-gradient(135deg,#FCE3EC,#E7E4F8)" },
  myeongdong: { alt: "Crowded Myeongdong shopping street with food stalls", tint: "linear-gradient(135deg,#FFF0C7,#FFE9DC)" },
  itaewon: { alt: "Seoul Central Mosque in Itaewon", tint: "linear-gradient(135deg,#D4F0DF,#E2EEF9)" },
  namdaemun: { alt: "Namdaemun Market street with food stalls at dusk", tint: "linear-gradient(135deg,#FFE9DC,#F3EAD8)" },
};
