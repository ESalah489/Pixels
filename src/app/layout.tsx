import type { Metadata, Viewport } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import type { JSX, ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { PixelPreloader } from "@/components/layout/PixelPreloader";
import { QuickCommsDock } from "@/components/layout/QuickCommsDock";
import { SplitFooter } from "@/components/layout/SplitFooter";
import { AppProviders } from "@/providers/AppProviders";
import { buildRootMetadata } from "@/utils/seo";
import { buildStructuredDataJson } from "@/utils/structured-data";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-chakra-petch",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  fallback: ["Consolas", "Courier New", "monospace"],
});

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#69984b",
};

export interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  const jsonLdString = buildStructuredDataJson();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${chakraPetch.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html:
              "html,body,*{scrollbar-width:none!important;-ms-overflow-style:none!important;}::-webkit-scrollbar,html::-webkit-scrollbar,body::-webkit-scrollbar,*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;background:transparent!important;}",
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="relative flex min-h-screen select-none flex-col bg-[#F4F4F2] text-[#1C1C1C]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <AppProviders>
          <PixelPreloader />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-terracotta focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#FFFFFF]"
          >
            SKIP TO MAIN CONTENT
          </a>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <QuickCommsDock />
          <SplitFooter />
        </AppProviders>
      </body>
    </html>
  );
}
