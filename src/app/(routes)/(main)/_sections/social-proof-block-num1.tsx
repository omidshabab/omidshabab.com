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

const LandingSocialProofBlockNum1SectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="flex flex-col gap-y-8 max-w-md items-center">
        <div className="text-center">
          Built from&nbsp;
          <span className="text-primary bg-primary/5">
            studying 127 personal brand campaigns — including
          </span>
          &nbsp;Elon Musk and Gary Vee — for what actually&nbsp;
          <span className="text-primary bg-primary/5">
            gets a personal brand found
          </span>
          &nbsp;— That research is the foundation behind everything I&apos;m
          building and reporting on here
        </div>

        <RegistrationForm
          primary_cta="Follow Build — Now"
          cta_location="social-proof-campaigns"
          webhookUrl={webhookUrl}
          source="website"
          {...newsletter_dialog}
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingSocialProofBlockNum1SectionV1;
