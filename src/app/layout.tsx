import type { Metadata } from "next";
import { Cairo, Inter, Space_Grotesk } from "next/font/google";
import { ThemeBootScript } from "@/components/ThemeBootScript";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getRequestLocale } from "@/lib/locale";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/** Arabic body — Turbopack-safe Cairo config (arabic subset + variable defaults). */
const arabic = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});

/** Arabic display — god-mode uses Cairo for display-ar as well. */
const arabicDisplay = Cairo({
  variable: "--font-display-ar",
  subsets: ["arabic"],
  // Cairo is a variable font — omit `weight` so next/font emits a single query.
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const fontVars =
    locale === "ar"
      ? `${arabic.variable} ${arabicDisplay.variable}`
      : `${display.variable} ${body.variable}`;

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${fontVars} h-full`}
    >
      <body className="min-h-full overflow-x-clip antialiased">
        <ThemeBootScript />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
