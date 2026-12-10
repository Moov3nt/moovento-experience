import type { Metadata } from "next";

import VisionEssay from "./VisionEssay";

export const metadata: Metadata = {
  title: "Visione",
  description:
    "Il valore emerge dalle relazioni. REVEALUE le rende leggibili per comprendere sistemi complessi, esplorare opportunità e governare le scelte con responsabilità.",
  alternates: {
    canonical: "/visione",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/visione",
    siteName: "REVEALUE",
    title: "Visione",
    description:
      "Il valore emerge dalle relazioni. REVEALUE le rende leggibili per comprendere sistemi complessi, esplorare opportunità e governare le scelte con responsabilità.",
    images: [
      {
        url: "/revealue-social.png",
        width: 1200,
        height: 630,
        alt: "REVEALUE — Rendere visibile il valore che un evento genera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visione",
    description:
      "Il valore emerge dalle relazioni. REVEALUE le rende leggibili per comprendere sistemi complessi, esplorare opportunità e governare le scelte con responsabilità.",
    images: {
      url: "/revealue-social.png",
      alt: "REVEALUE — Rendere visibile il valore che un evento genera",
    },
  },
};
export default function VisionPage() {
  return <VisionEssay />;
}
