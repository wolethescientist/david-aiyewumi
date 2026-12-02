import type { Metadata, Viewport } from "next";
import { archivo, instrumentSans, jetbrainsMono } from "./fonts";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { SiteNav } from "@/components/site-nav";
import { AnchorAlign } from "@/components/anchor-align";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — Full-Stack & Mobile Engineer`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description:
    "David Aiyewumi (Wole) — full-stack and mobile engineer in Abuja, Nigeria, shipping production web, iOS, Android and backend systems for aviation, government and fintech. Open to remote roles worldwide.",
  keywords: [
    "David Aiyewumi",
    "Wole",
    "Full-Stack Engineer",
    "Mobile Engineer",
    "React Native",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Abuja Nigeria",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Full-Stack & Mobile Engineer`,
    description:
      "3+ years shipping production web, mobile and backend systems with React, Next.js, React Native (Expo), Node.js and Python.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Full-Stack & Mobile Engineer`,
    description:
      "Full-stack and mobile engineer building production web and mobile products. Open to remote roles worldwide.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <AnchorAlign />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
