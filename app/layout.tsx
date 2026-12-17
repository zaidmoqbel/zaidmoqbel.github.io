import type { Metadata, Viewport } from "next";
import { Readex_Pro, Red_Hat_Mono } from "next/font/google";
import { profile, site } from "@/content";
import { siteUrl } from "./site-url";
import "./globals.css";

const sans = Readex_Pro({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const mono = Red_Hat_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: "/", title: site.title, description: site.description, siteName: "ZaidOS",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.headline}` }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1a33" },
    { media: "(prefers-color-scheme: light)", color: "#f7f4ec" },
  ],
};

// Runs before first paint so the saved theme never flashes.
const init = `(function(){var d=document.documentElement.dataset,g=function(k){try{return localStorage.getItem(k)}catch(e){}};
d.theme=g("zaidos-theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");d.wall=g("zaidos-wall")||"amman";
try{if(sessionStorage.getItem("zaidos-booted"))d.boot="skip"}catch(e){}if(matchMedia("(prefers-reduced-motion: reduce)").matches)d.boot="skip"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-wall="amman" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>{children}</body>
    </html>
  );
}
