import type { Metadata } from "next";
import { TouristView } from "./tourist-view";

export const metadata: Metadata = { title: "Tourist information centers in Seoul | Mashi" };

export default function TouristPage() {
  return <TouristView />;
}
