"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

const LandingWhatImBuildingSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("building");
  const locale = useLocale();

  return (
    <SectionWrapper>
      <div className="flex flex-col flex-1 gap-y-8 items-start">
        <div className="flex flex-col gap-y-1.5">
          <h2>
            {t("title_prefix")}{" "}
            <span className="text-primary">{t("title_highlight")}</span>
          </h2>
          <p>{t("body")}</p>
        </div>

        <NewsletterForm
          cta_location="what-im-building"
          webhookUrl={webhookUrl}
        />
      </div>

      <div
        onContextMenu={(e) => e.preventDefault()}
        className="aspect-3/4 flex-1 min-w-0 bg-primary/[1%] border-2 border-primary/5"
      >
        <Image
          width={896}
          height={1200}
          src={locale === "fa" ? "/images/sections/home-problem.fa.webp" : "/images/sections/home-problem.webp"}
          alt={t("image_alt")}
          className="px-1 py-1 aspect-3/4 h-full w-full object-cover"
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingWhatImBuildingSectionV1;
