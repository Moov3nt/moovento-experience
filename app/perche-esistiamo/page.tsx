import type { Metadata } from "next";

import EmergenceFoundation from "./EmergenceFoundation";

export const metadata: Metadata = {
  title: "Perché esistiamo",
  description:
    "REVEALUE nasce per far emergere il valore che resta invisibile nella complessità: relazioni, dipendenze e influenze che orientano decisioni responsabili e apprendimento.",
  alternates: {
    canonical: "/perche-esistiamo",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/perche-esistiamo",
    siteName: "REVEALUE",
    title: "Perché esistiamo",
    description:
      "REVEALUE nasce per far emergere il valore che resta invisibile nella complessità: relazioni, dipendenze e influenze che orientano decisioni responsabili e apprendimento.",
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
    title: "Perché esistiamo",
    description:
      "REVEALUE nasce per far emergere il valore che resta invisibile nella complessità: relazioni, dipendenze e influenze che orientano decisioni responsabili e apprendimento.",
    images: {
      url: "/revealue-social.png",
      alt: "REVEALUE — Rendere visibile il valore che un evento genera",
    },
  },
};
export default function WhyPage() {
  return <EmergenceFoundation />;
}
