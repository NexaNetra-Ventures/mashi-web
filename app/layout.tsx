import type { Metadata } from "next";
import { Baloo_2, Poppins, Inter, Noto_Sans_KR, Hahmlet, IBM_Plex_Sans_KR } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["800"] });
const noto = Noto_Sans_KR({ variable: "--font-noto-kr", subsets: ["latin"], weight: ["500"], preload: false });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const hahmlet = Hahmlet({ variable: "--font-hahmlet", subsets: ["latin"], weight: ["600", "700"] });
const plex = IBM_Plex_Sans_KR({ variable: "--font-plex-kr", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Mashi: Trusted Food Discovery in Seoul",
  description:
    "Mashi helps travelers find food in Seoul that fits their dietary needs, from halal and vegetarian to no pork and allergies.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${baloo.variable} ${noto.variable} ${poppins.variable} ${hahmlet.variable} ${plex.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
