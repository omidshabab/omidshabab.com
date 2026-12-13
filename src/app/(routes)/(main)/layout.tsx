import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import React from "react";

const OG_IMAGE = "https://omidshabab.com/profile-image.png";

const person_json_ld = (description: string, job_title: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Omid Shabab",
  url: "https://omidshabab.com/",
  image: OG_IMAGE,
  jobTitle: job_title,
  description,
  sameAs: [
    "https://github.com/omidshabab",
    "https://instagram.com/omidshabab_channel",
    "https://www.tiktok.com/@omidshabab_channel",
    "https://x.com/omidshabab_com",
    "https://www.youtube.com/@omidshabab_channel",
    "https://www.linkedin.com/in/omid-shabab/",
  ],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  const title = t("title");
  const description = t("description");

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: "https://omidshabab.com/",
    },
    openGraph: {
      title,
      description,
      url: "https://omidshabab.com/",
      siteName: "Omid Shabab",
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1024,
          height: 1024,
          alt: t("og_alt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("meta");

  const website_json_ld = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Omid Shabab",
    url: "https://omidshabab.com/",
    description: t("description"),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            person_json_ld(t("description"), t("job_title")),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website_json_ld) }}
      />
      {children}
    </>
  );
}
