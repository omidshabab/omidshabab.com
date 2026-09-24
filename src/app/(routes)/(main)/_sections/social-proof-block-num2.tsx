"use client";

import RegistrationForm from "@/components/registration-form";
import SectionWrapper from "@/components/section-wrapper";

const newsletter_dialog = {
  dialog_title: (
    <>
      Never Miss a <span className="text-primary">Build Report —</span>
    </>
  ),
  dialog_description:
    "— drop your details and get the weekly build-in-public report — no spam — just real numbers and real mistakes",
  submit_label: "Follow Build — Now",
};

const LandingSocialProofBlockNum2SectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="flex flex-col gap-y-8 max-w-md items-center">
        <div className="text-center text-[22px] leading-8">
          Four REAL Products Shipped In Three Months{" "}
          <span className="text-primary bg-primary/5">
            — the Workshop, Scorecard, and Guide launched September 1, 2026,
          </span>
          &nbsp;DS-SH followed September 22, and DS-CS is next — NOT A ROADMAP
          — SHIPPED
        </div>

        <RegistrationForm
          primary_cta="Follow Build — Now"
          cta_location="social-proof-shipped"
          webhookUrl={webhookUrl}
          source="website"
          {...newsletter_dialog}
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingSocialProofBlockNum2SectionV1;
