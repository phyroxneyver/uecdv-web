import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Unidad Educativa Centro de Vida | Educación Bilingüe y Cristocéntrica",
  description:
    "Unidad Educativa Centro de Vida en Cochabamba, Bolivia. Educación bilingüe con principios cristianos para los niveles Inicial, Primaria y Secundaria.",
  keywords: [
    "Unidad Educativa Centro de Vida",
    "colegio cristiano Cochabamba",
    "educación bilingüe",
    "educación cristocéntrica",
    "colegio en Sirpita",
    "inicial primaria secundaria Cochabamba"
  ],
  authors: [{ name: "Unidad Educativa Centro de Vida" }],
  creator: "Unidad Educativa Centro de Vida",
  metadataBase: new URL("https://uecdv-web.vercel.app"),
  openGraph: {
    title: "Unidad Educativa Centro de Vida",
    description: siteConfig.description,
    url: "https://uecdv-web.vercel.app",
    siteName: "Unidad Educativa Centro de Vida",
    locale: "es_BO",
    type: "website",
    images: [
      {
        url: siteConfig.logo,
        width: 1200,
        height: 1200,
        alt: "Logo oficial de la Unidad Educativa Centro de Vida"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Unidad Educativa Centro de Vida",
    description: siteConfig.description,
    images: [siteConfig.logo]
  },
  icons: {
    icon: siteConfig.logo,
    shortcut: siteConfig.logo,
    apple: siteConfig.logo
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a4395"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <Script id="uecdv-theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var storageKey = 'uecdv-theme';
                var storedTheme = window.localStorage.getItem(storageKey);
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var theme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : (prefersDark ? 'dark' : 'light');
                document.documentElement.classList.toggle('dark', theme === 'dark');
                document.documentElement.style.colorScheme = theme;
              } catch (error) {}
            })();
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-white font-sans text-slate-950 antialiased selection:bg-brand-yellow/40 dark:bg-slate-950 dark:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
