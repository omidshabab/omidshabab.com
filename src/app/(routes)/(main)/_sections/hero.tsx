"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

const value_props = ["v1", "v2", "v3"] as const;

const LandingHeroSectionV1 = ({ webhookUrl }: { webhookUrl?: string }) => {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <SectionWrapper className="md:pt-0 border-0">
      <div className="flex flex-col flex-1 gap-y-8">
        <div className="flex flex-col gap-y-1.5">
          <h2>
            {t("title_prefix")}{" "}
            <span className="text-primary">{t("title_highlight")}</span>
          </h2>
          <p>{t("subtitle")}</p>
          <div className="flex flex-col gap-y-1">
            {value_props.map((value) => (
              <p key={value}>— {t(`value_props.${value}`)}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-y-2.5 items-start">
          <NewsletterForm cta_location="hero" webhookUrl={webhookUrl} />

          <div className="text-[18px] opacity-80 leading-6.5">
            {t("microcopy")}
          </div>
        </div>
      </div>

      <div
        onContextMenu={(e) => e.preventDefault()}
        className="aspect-3/4 flex-1 min-w-0 bg-primary/[1%] border-2 border-primary/5"
      >
        <Image
          width={896}
          height={1200}
          src={locale === "fa" ? "/images/sections/home-hero.fa.webp" : "/images/sections/home-hero.webp"}
          loading="eager"
          alt={t("image_alt")}
          className="px-1 py-1 aspect-3/4 h-full w-full object-cover"
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingHeroSectionV1;
