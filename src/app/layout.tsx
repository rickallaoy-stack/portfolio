import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { PROFILE } from "@/data/portfolio";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.shortName} — Ingénierie Mobile, 3D & Réseaux`,
  description:
    "Portfolio de Michel-Alberich Yao N'ZUE KOUAKOU (Étudiant L3 SRIT · ESATIC Abidjan). Projets Flutter 3D, mobilité urbaine IA (TransitCI), vitrine ESATIC, réseaux Cisco & supervision.",
  keywords: [
    "Michel-Alberich N'Zue",
    "Portfolio",
    "ESATIC",
    "Flutter",
    "Study Buddy 3D",
    "TransitCI",
    "Abidjan",
    "SRIT",
  ],
  openGraph: {
    title: `${PROFILE.shortName} — Ingénierie Mobile, 3D & Réseaux`,
    description:
      "Study Buddy 3D (WebGL2), TransitCI (Lauréat Vibeathon 2026), Section Dev Mobile ESATIC et Infrastructures Réseaux.",
    type: "website",
    locale: "fr_FR",
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('portfolio-theme');
    if (t === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[#F26430]/30 selection:text-[#F26430]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
