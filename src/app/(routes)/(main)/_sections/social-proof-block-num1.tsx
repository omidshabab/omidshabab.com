"use client";

import NewsletterForm from "@/components/newsletter-form";
import SectionWrapper from "@/components/section-wrapper";
import { useTranslations } from "next-intl";

const accent = (chunks: React.ReactNode) => (
  <span className="text-primary bg-primary/5">{chunks}</span>
);

const LandingSocialProofBlockNum1SectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  const t = useTranslations("social_proof");

  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="flex flex-col gap-y-8 max-w-md items-center">
        <div className="text-center">{t.rich("campaigns", { accent })}</div>

        <NewsletterForm
          cta_location="social-proof-campaigns"
          webhookUrl={webhookUrl}
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingSocialProofBlockNum1SectionV1;
