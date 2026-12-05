import Link from "next/link";
import { css } from "@/lib/css";
import { EmailForm } from "./email-form";
import { Logo } from "./logo";

const HOME_LINKS: [string, string][] = [["Food map", "/#map"], ["Today’s spots", "/#picks"], ["How we verify", "/#labels"], ["Our team", "/#team"], ["Contact", "/about"]];
const SITE_LINKS: [string, string][] = [["Areas", "/areas"], ["Blog", "/blog"], ["Tourist centers", "/tourist-centers"], ["About us", "/about"], ["Contact", "/about"]];

export function Footer({ variant = "site" }: { variant?: "home" | "site" }) {
  const links = variant === "home" ? HOME_LINKS : SITE_LINKS;
  return (
    <footer style={css("background: #24457A; color: #FFE9DC")}>
      <div style={css("max-width: 1240px; margin: 0 auto; padding: 56px 32px 32px; display: flex; flex-wrap: wrap; gap: 40px; justify-content: space-between")}>
        <div style={css("flex: 1 1 360px; min-width: 0")}>
          <Logo uid="f" wordColor="#FFF6EC" />
          <p style={css("margin: 8px 0 0; font-size: 15px; line-height: 1.6; max-width: 380px")}>Trusted food discovery in Seoul, for every dietary need.</p>
          <nav aria-label="Footer" style={css("margin-top: 20px; display: flex; flex-wrap: wrap; gap: 8px 22px; font-size: 14px")}>
            {links.map(([t, href]) => (
              <Link key={t} href={href} style={{ color: "#FFE9DC" }}>{t}</Link>
            ))}
          </nav>
        </div>
        <div style={css("flex: 0 1 420px; min-width: 0")}>
          <p style={css("margin: 0; font-size: 16px; font-weight: 700")}>The app is coming to iOS and Android</p>
          <div style={css("margin-top: 12px")}>
            <EmailForm
              id="email-foot"
              formStyle="display: flex; flex-wrap: wrap; gap: 8px"
              inputStyle="flex: 1 1 200px; min-width: 0; height: 48px; box-sizing: border-box; border: 0; border-radius: 14px; padding: 0 14px; font-family: inherit; font-size: 15px"
              buttonStyle="height: 48px; padding: 0 20px; border: 0; border-radius: 14px; background: #E65A28; color: #FFFFFF; font-family: inherit; font-size: 15px; font-weight: 700; cursor: pointer"
              button="Join the waitlist"
              thanksStyle="color: #FFE9DC"
            />
          </div>
        </div>
      </div>
      <p style={css("max-width: 1240px; margin: 0 auto; padding: 20px 32px 32px; box-sizing: border-box; font-size: 13px; color: #F2B99C; border-top: 1px solid rgba(225,255,232,0.15)")}>© 2026 Mashi. All rights reserved.</p>
    </footer>
  );
}
