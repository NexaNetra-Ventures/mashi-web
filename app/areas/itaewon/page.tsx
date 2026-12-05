import type { Metadata } from "next";
import { ItaewonView } from "./itaewon-view";

export const metadata: Metadata = { title: "Itaewon halal and Muslim-friendly food | Mashi" };

export default function ItaewonPage() {
  return <ItaewonView />;
}
