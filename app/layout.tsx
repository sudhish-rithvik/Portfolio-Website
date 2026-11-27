import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import CursorReticle from "../components/CursorReticle";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./evolution.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sudhishrithvik.dev";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Sudhish Rithvik: Software & AI/ML Developer",
  description:
    "Sudhish Rithvik's developer portfolio: AI/ML systems, full-stack products, zero-knowledge privacy, and hackathon engineering.",
  keywords: [
    "Sudhish Rithvik",
    "Software Developer",
    "AI/ML Developer",
    "Full-Stack Engineer",
    "Zero-Knowledge Proofs",
    "Chennai Institute of Technology",
    "Computer Science",
    "Portfolio",
  ],
  openGraph: {
    title: "Sudhish Rithvik: Software & AI/ML Developer",
    description:
      "Sudhish Rithvik's developer portfolio: AI/ML systems, full-stack products, zero-knowledge privacy, and hackathon engineering.",
    type: "website",
    url: "/",
    siteName: "Sudhish Rithvik",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudhish Rithvik: Software & AI/ML Developer",
    description:
      "AI/ML systems, full-stack products, zero-knowledge privacy, and hackathon projects by Sudhish Rithvik.",
  },
};

export const viewport: Viewport = {
  themeColor: "#EBEAE6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload("/assets/hardware_laptop.glb", { as: "fetch", crossOrigin: "anonymous" });
  preload("/assets/textures/bg.jpg", { as: "image", crossOrigin: "anonymous" });
  preload("/assets/textures/Mac Keyboard.jpg", {
    as: "image",
    crossOrigin: "anonymous",
  });

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);`}
        </Script>
        <div className="grain-overlay" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Sudhish Rithvik B",
              url: SITE_URL,
              email: "sudhishrithvik003@gmail.com",
              telephone: "+918248153874",
              jobTitle: "Software & AI/ML Developer",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Chennai Institute of Technology",
              },
              sameAs: [
                "https://github.com/sudhish-rithvik/",
                "https://www.linkedin.com/in/sudhishrithvik/",
                "https://www.instagram.com/sudhish_rithvik",
              ],
            }),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
        <CursorReticle />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
