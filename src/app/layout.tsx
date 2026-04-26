import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zeyn.vercel.app"), // ajustamos cuando tengamos dominio
  title: {
    default: "Zeyn — Desarrollador Fullstack",
    template: "%s — Zeyn",
  },
  description:
    "Desarrollador fullstack especializado en React, Next.js y arquitectura de software. Construyo soluciones reales para problemas complejos.",
  keywords: ["desarrollador fullstack", "Next.js", "React", "TypeScript", "Panamá"],
  authors: [{ name: "Zeyn" }],
  creator: "Zeyn",
  openGraph: {
    type: "website",
    locale: "es_PA",
    url: "https://zeyn.vercel.app",
    siteName: "Zeyn",
    title: "Zeyn — Desarrollador de Software Fullstack",
    description:
      "Desarrollador fullstack especializado en React, Next.js y arquitectura de software.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="bottom-right"
            theme="system"
            toastOptions={{ style: { fontFamily: "var(--font-geist-sans)" } }}
          />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}