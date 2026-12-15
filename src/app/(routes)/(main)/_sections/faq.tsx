"use client";

import SectionWrapper from "@/components/section-wrapper";
import FaqAccordion from "@/components/faq-accordion";
import { Button } from "@/components/button";
import Link from "next/link";
import { useTranslations } from "next-intl";

const questions = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

const LandingFAQSectionV1 = () => {
  const t = useTranslations("faq");

  const items = questions.map((value) => ({
    value,
    question: t(`items.${value}.question`),
    answer: t(`items.${value}.answer`),
  }));

  return (
    <SectionWrapper className="justify-center items-center md:pb-10">
      <div className="max-w-2xl w-full flex flex-col items-center gap-y-2.5">
        <div className="flex flex-col gap-y-1.5 pb-5 max-w-xl">
          <h2 className="text-center">
            {t("heading_prefix")}{" "}
            <span className="text-primary">{t("heading_highlight")}</span>
          </h2>
        </div>

        <FaqAccordion items={items} className="max-w-5xl w-full" />

        <div className="max-w-md text-center pt-5 flex flex-col gap-y-2.5 items-center">
          <h3>
            {t("contact.title_prefix")}{" "}
            <span className="text-primary">{t("contact.title_highlight")}</span>
          </h3>
          <p className="text-[18px]">{t("contact.body")}</p>

          <div className="pt-5">
            <Link href="mailto:omidshabab.founder@gmail.com">
              <Button variant="secondary" className="text-[18px] px-3.5 border">
                {t("contact.email_cta")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingFAQSectionV1;
