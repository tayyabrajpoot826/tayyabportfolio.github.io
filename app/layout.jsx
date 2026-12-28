import { DM_Sans, Inter } from "next/font/google";
import { site } from "@/data/site";
import "@/styles/base.css";
import "@/styles/preloader.css";
import "@/styles/header.css";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/marquee.css";
import "@/styles/experience.css";
import "@/styles/why-hire-me.css";
import "@/styles/skills.css";
import "@/styles/projects.css";
import "@/styles/contact.css";
import "@/styles/footer.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0f0e0e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal] { opacity: 1; }"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
