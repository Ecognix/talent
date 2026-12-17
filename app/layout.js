import "./globals.css";
import { SiteHeader, SiteFooter } from "../components/SiteShell";

export const metadata = {
  title: "Vani House | 360° Talent Management & Live Concert House · Guwahati & Pan-India",
  description:
    "Vani House is a boutique 360° talent management, influencer agency, artist booking, and live concert production house headquartered in Guwahati, Northeast India, operating pan-India.",
  keywords: [
    "Vani House",
    "talent management Guwahati",
    "influencer agency Northeast India",
    "artist booking Assam",
    "live concert production Guwahati",
    "celebrity management India",
    "brand sponsorships Northeast",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
