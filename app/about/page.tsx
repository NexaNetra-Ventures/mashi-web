import type { Metadata } from "next";
import { AboutView } from "./about-view";

export const metadata: Metadata = { title: "About Mashi" };

export default function AboutPage() {
  return <AboutView />;
}
