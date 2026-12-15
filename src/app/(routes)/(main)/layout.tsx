import { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import React from "react";

const OG_IMAGE = "https://omidshabab.vercel.app/profile-image.png";

const person_json_ld = (
  description: string,
  job_title: string,
  name: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url: "https://omidshabab.vercel.app/",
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
  const locale = await getLocale();
  const name = locale === "fa" ? "امید شباب" : "Omid Shabab";
  const title = t("title");
  const description = t("description");

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: "https://omidshabab.vercel.app/",
    },
    openGraph: {
      title,
      description,
      url: "https://omidshabab.vercel.app/",
      siteName: name,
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
  const locale = await getLocale();
  const name = locale === "fa" ? "امید شباب" : "Omid Shabab";

  const website_json_ld = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: "https://omidshabab.vercel.app/",
    description: t("description"),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            person_json_ld(t("description"), t("job_title"), name),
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
