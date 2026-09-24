import { Metadata } from "next";
import React from "react";

const TITLE = "Omid Shabab — Building Dastyare Social in Public";
const DESCRIPTION =
  "Weekly Build-In-Public Reports on Building Dastyare Social — Real Numbers, Real Decisions, No Highlight Reel — Follow the Journey";
const OG_IMAGE = "https://omidshabab.com/profile-image.png";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1024,
        height: 1024,
        alt: "Omid Shabab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function layout({ children }: { children: React.ReactNode }) {
  return children;
}
