"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import { useTranslations } from "next-intl";

const accent = (chunks: React.ReactNode) => (
  <span className="text-primary bg-primary/5">{chunks}</span>
);

const LandingSocialProofBlockNum2SectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("social_proof");

  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="flex flex-col gap-y-8 max-w-md items-center">
        <div className="text-center text-[22px] leading-8">
          {t.rich("shipped", { accent })}
        </div>

        <NewsletterForm
          cta_location="social-proof-shipped"
          webhookUrl={webhookUrl}
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingSocialProofBlockNum2SectionV1;
