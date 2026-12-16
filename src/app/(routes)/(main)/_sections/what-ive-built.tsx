"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import { useTranslations } from "next-intl";

const allItems = ["item1", "item2", "item3", "item4"] as const;

const LandingWhatIHaveBuiltSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("timeline");
  const items = allItems.filter((item) => t.has(`items.${item}.event`));

  return (
    <SectionWrapper className="justify-center items-center">
      <div className="flex flex-col gap-y-8 items-center">
        <div className="flex flex-col max-w-2xl gap-y-2.5 items-center">
          <h2 className="text-center">
            {t("title_prefix")}{" "}
            <span className="text-primary bg-primary/5">
              {t("title_highlight")}
            </span>
          </h2>
          <p className="text-center">{t("intro")}</p>
        </div>

        <div className="flex flex-col w-full max-w-2xl gap-y-3">
          {items.map((item) => (
            <div
              key={item}
              className="flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-1 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5"
            >
              <span className="w-fit shrink-0 whitespace-nowrap text-primary bg-primary/5">
                {t(`items.${item}.date`)} —
              </span>
              <span className="leading-8 text-secondary/80 text-[22px]">
                {t(`items.${item}.event`)}
              </span>
            </div>
          ))}
        </div>

        <NewsletterForm cta_location="timeline" webhookUrl={webhookUrl} />
      </div>
    </SectionWrapper>
  );
};

export default LandingWhatIHaveBuiltSectionV1;
