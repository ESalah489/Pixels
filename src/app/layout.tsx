import type { Metadata, Viewport } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import type { JSX, ReactNode } from "react";
import { AppProviders } from "@/providers/AppProviders";
import { buildRootMetadata, buildStructuredDataJson } from "@/utils/seo";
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
  themeColor: "#E65132",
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
      className={`${chakraPetch.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full select-none flex-col bg-[#F4F4F2] text-[#1C1C1C]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
