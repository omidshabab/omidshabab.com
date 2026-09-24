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

const LandingFinalCTASectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <SectionWrapper className="justify-center items-center">
      <div className="max-w-xl text-center pt-5 flex flex-col gap-y-2.5 items-center">
        <h3>
          Watch a Personal Brand Company Get Built{" "}
          <span className="text-primary">
            by Someone ACTUALLY Building His Own
          </span>
        </h3>
        <p>Weekly Reports, Real Numbers, No Highlight Reel</p>

        <div className="pt-5">
          <RegistrationForm
            primary_cta="Follow Build — Now"
            cta_location="final-cta"
            webhookUrl={webhookUrl}
            source="website"
            {...newsletter_dialog}
          />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingFinalCTASectionV1;
