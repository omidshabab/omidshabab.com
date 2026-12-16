"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import { FootprintsIcon } from "lucide-react";
import { useTranslations } from "next-intl";

const steps = ["step1", "step2", "step3"] as const;

const LandingHowItWorksSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("how_it_works");

  return (
    <SectionWrapper className="justify-center items-center">
      <div className="flex flex-col gap-y-8 items-center">
        <div className="flex flex-col max-w-2xl gap-y-2.5 items-center">
          <h2 className="text-center">
            {t("heading_prefix")}{" "}
            <span className="text-primary bg-primary/5">
              {t("heading_highlight")}
            </span>
          </h2>
          <p className="text-center">{t("intro")}</p>
        </div>

        <NewsletterForm cta_location="how-i-build" webhookUrl={webhookUrl} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-5 mt-5">
          {steps.map((step) => (
            <div
              key={step}
              className="flex flex-col col-span-1 h-min gap-y-3 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5"
            >
              <FootprintsIcon className="text-primary" />{" "}
              <h5 className="leading-tight text-secondary">
                <span className="text-primary bg-primary/5">
                  {t(`steps.${step}.label`)}
                </span>{" "}
                {t(`steps.${step}.title`)}
              </h5>
              <span className="leading-8 text-secondary/80 text-[22px]">
                {t(`steps.${step}.body`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingHowItWorksSectionV1;
