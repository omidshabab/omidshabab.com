"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import { useTranslations } from "next-intl";

const LandingFinalCTASectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("final_cta");

  return (
    <SectionWrapper className="justify-center items-center">
      <div className="max-w-xl text-center pt-5 flex flex-col gap-y-2.5 items-center">
        <h3>
          {t("title_prefix")}{" "}
          <span className="text-primary">{t("title_highlight")}</span>
        </h3>
        <p>{t("subtitle")}</p>

        <div className="pt-5">
          <NewsletterForm cta_location="final-cta" webhookUrl={webhookUrl} />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingFinalCTASectionV1;
