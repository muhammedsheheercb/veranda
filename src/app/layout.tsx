import type { Metadata, Viewport } from "next";
import { Figtree, Imbue, Sacramento } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PhoneMotion } from "@/components/motion/phone-motion";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Particles } from "@/components/site/particles";
import { QuickActions } from "@/components/site/quick-actions";
import { site } from "@/lib/site";
import "./globals.css";

const display = Imbue({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--f-display",
});
const body = Figtree({ subsets: ["latin"], variable: "--f-body" });
const sign = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-sign",
});

export const metadata: Metadata = {
  title: `${site.name} · ${site.tagline}`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1f",
  colorScheme: "dark",
  viewportFit: "cover",
};

/** Keeps the opening status fresh while every page stays statically served. */
export const revalidate = 300;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <ViewTransitions>
      <html
        lang="en-GB"
        className={`${display.variable} ${body.variable} ${sign.variable} antialiased`}
      >
        <body>
          <MotionProvider>
            <Header />
            <Particles />
            {children}
            <Footer />
            <QuickActions />
            <PhoneMotion />
          </MotionProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
