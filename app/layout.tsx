import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

// Self-hosted variable fonts (see app/fonts). `variable` exposes each as a CSS
// variable that globals.css picks up.
const display = localFont({
  src: "./fonts/Bricolage.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.role}`, template: `%s | ${site.name}` },
  description: site.intro,
  openGraph: {
    title: `${site.name}: ${site.role}`,
    description: site.intro,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <div className="site-bg" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {/* Without JavaScript nothing can reveal the hidden content, so show it. */}
        <noscript>
          <style>{"[data-hero-title],[data-hero-item]{visibility:visible!important}[data-reveal]{opacity:1!important}"}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
