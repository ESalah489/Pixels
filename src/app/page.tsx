import type { JSX } from "react";
import { HomeView } from "@/features/home/views/HomeView";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/utils/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function HomePage(): JSX.Element {
  return <HomeView />;
}
