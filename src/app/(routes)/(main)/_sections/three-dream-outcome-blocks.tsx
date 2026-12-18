"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

const LandingThreeDreamOutcomeBlocksSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("outcomes");
  const locale = useLocale();

  return (
    <>
      <SectionWrapper className="md:flex-row-reverse">
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">{t("block1.eyebrow")}</p>
            <h2>{t("block1.title")}</h2>
            <p>{t("block1.body")}</p>
          </div>

          <NewsletterForm cta_location="value-block-1" webhookUrl={webhookUrl} />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 min-w-0 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src={locale === "fa" ? "/images/sections/home-value-1.fa.webp" : "/images/sections/home-value-1.webp"}
            alt={t("block1.image_alt")}
            className="px-1 py-1 aspect-3/4 h-full w-full object-cover"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">{t("block2.eyebrow")}</p>
            <h2>{t("block2.title")}</h2>
            <p>{t("block2.body")}</p>
          </div>

          <NewsletterForm cta_location="value-block-2" webhookUrl={webhookUrl} />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 min-w-0 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src={locale === "fa" ? "/images/sections/home-value-2.fa.webp" : "/images/sections/home-value-2.webp"}
            alt={t("block2.image_alt")}
            className="px-1 py-1 aspect-3/4 h-full w-full object-cover"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper className="md:flex-row-reverse">
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">{t("block3.eyebrow")}</p>
            <h2>{t("block3.title")}</h2>
            <p>{t("block3.body")}</p>
          </div>

          <NewsletterForm cta_location="value-block-3" webhookUrl={webhookUrl} />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 min-w-0 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src={locale === "fa" ? "/images/sections/home-value-3.fa.webp" : "/images/sections/home-value-3.webp"}
            alt={t("block3.image_alt")}
            className="px-1 py-1 aspect-3/4 h-full w-full object-cover"
          />
        </div>
      </SectionWrapper>
    </>
  );
};

export default LandingThreeDreamOutcomeBlocksSectionV1;
