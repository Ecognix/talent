import "./globals.css";
import { SiteHeader, SiteFooter } from "../components/SiteShell";

export const metadata = {
  title: "Vani House | 360° Talent Management & Influencer Marketing · India",
  description:
    "Vani House is a boutique 360° talent management, influencer marketing, creator representation, and live booking house headquartered in Guwahati, Assam, operating across India.",
  keywords: [
    "Vani House",
    "talent management India",
    "influencer marketing agency India",
    "creator management Guwahati",
    "brand sponsorships India",
    "celebrity management India",
    "artist booking Assam",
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
