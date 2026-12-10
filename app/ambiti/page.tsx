import type { Metadata } from "next";

import AmbitiPropagation from "./AmbitiPropagation";

export const metadata: Metadata = {
  title: "Ambiti",
  description:
    "Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti applicativi di REVEALUE: relazioni, decisioni governate e risultati osservati restano collegati, con i limiti dell'evidenza dichiarati.",
  alternates: {
    canonical: "/ambiti",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/ambiti",
    siteName: "REVEALUE",
    title: "Ambiti",
    description:
      "Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti applicativi di REVEALUE: relazioni, decisioni governate e risultati osservati restano collegati, con i limiti dell'evidenza dichiarati.",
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
    title: "Ambiti",
    description:
      "Eventi sportivi, grandi eventi e mobilità urbana sono i primi ambiti applicativi di REVEALUE: relazioni, decisioni governate e risultati osservati restano collegati, con i limiti dell'evidenza dichiarati.",
    images: {
      url: "/revealue-social.png",
      alt: "REVEALUE — Rendere visibile il valore che un evento genera",
    },
  },
};

export default function AmbitiPage() {
  return <AmbitiPropagation />;
}
