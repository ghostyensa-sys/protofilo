import type { Metadata } from "next";
import {
  Cairo,
  IBM_Plex_Sans_Arabic,
  Inter,
  Space_Grotesk,
} from "next/font/google";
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

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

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
      <body className="min-h-full antialiased">
        <ThemeBootScript />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
