import { Metadata } from "next";
import React from "react";

const TITLE = "Omid Shabab — Building Dastyare Social in Public";
const DESCRIPTION =
  "Weekly Build-In-Public Reports on Building Dastyare Social — Real Numbers, Real Decisions, No Highlight Reel — Follow the Journey";
const OG_IMAGE = "https://omidshabab.com/profile-image.png";

const person_json_ld = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Omid Shabab",
  url: "https://omidshabab.com/",
  image: OG_IMAGE,
  jobTitle: "Founder of Dastyare Social",
  description: DESCRIPTION,
  sameAs: [
    "https://github.com/omidshabab",
    "https://instagram.com/omidshabab_channel",
    "https://www.tiktok.com/@omidshabab_channel",
    "https://x.com/omidshabab_com",
    "https://www.youtube.com/@omidshabab_channel",
    "https://www.linkedin.com/in/omid-shabab/",
  ],
};

const website_json_ld = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Omid Shabab",
  url: "https://omidshabab.com/",
  description: DESCRIPTION,
};

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://omidshabab.com/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://omidshabab.com/",
    siteName: "Omid Shabab",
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
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person_json_ld) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website_json_ld) }}
      />
      {children}
    </>
  );
}
