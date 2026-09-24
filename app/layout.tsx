import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionProvider } from "@/components/motion-provider";
import { PageTransition } from "@/components/page-transition";
import "./globals.css";

// Brand font (headings, nav, buttons only — see /docs/brand-guide.md).
// Tw Cen MT Bold, self-hosted from the client's supplied .ttf — embedding
// rights confirmed (licensed via Giri Group's graphic designer).
const twCenMT = localFont({
  src: "../public/fonts/TwCenMT-Bold.ttf",
  weight: "700",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

// Body copy uses a humanist sans instead of Tw Cen MT Bold — a single bold
// geometric font reads as heavy/shouty in long-form paragraph text on
// screen. Deliberate deviation from the raw brand sheet; confirm with Giri
// Group before finalising (see /docs/brand-guide.md "Typography").
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// SITE_URL should be set to the production domain in Vercel project settings
// once one is assigned (see Prompt 13) — falls back to localhost for dev.
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Giri Group | Giri Consultants",
    template: "%s | Giri Group",
  },
  description:
    "Giri Consultants — Basotho-owned surveying, GIS, and spatial solutions consultancy in Lesotho.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${twCenMT.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
