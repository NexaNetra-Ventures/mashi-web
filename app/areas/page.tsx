import type { Metadata } from "next";
import { AreasExplorer } from "./areas-explorer";

export const metadata: Metadata = { title: "Explore Seoul by area | Mashi" };

export default function AreasPage() {
  return <AreasExplorer />;
}
