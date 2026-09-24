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

const timeline = [
  {
    date: "July 1, 2026",
    event: "Dastyare Social officially started",
  },
  {
    date: "September 1, 2026",
    event: "Workshop, Scorecard, and Guide launched",
  },
  {
    date: "September 22, 2026",
    event: "DS-SH launched",
  },
  {
    date: "September 27, 2026",
    event: "DS-CS launches",
  },
];

const LandingWhatIHaveBuiltSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <SectionWrapper className="justify-center items-center">
      <div className="flex flex-col gap-y-8 items-center">
        <div className="flex flex-col max-w-2xl gap-y-2.5 items-center">
          <h2 className="text-center">
            A Timeline,{" "}
            <span className="text-primary bg-primary/5">
              NOT a Highlight Reel
            </span>
          </h2>
          <p className="text-center">
            Four launches in three months, not a roadmap of intentions:
          </p>
        </div>

        <div className="flex flex-col w-full max-w-2xl gap-y-3">
          {timeline.map((item) => (
            <div
              key={item.date}
              className="flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-1 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5"
            >
              <span className="text-primary bg-primary/5 whitespace-nowrap">
                {item.date} —
              </span>
              <span className="leading-8 text-secondary/80 text-[22px]">
                {item.event}
              </span>
            </div>
          ))}
        </div>

        <RegistrationForm
          primary_cta="Follow Build — Now"
          cta_location="timeline"
          webhookUrl={webhookUrl}
          source="website"
          {...newsletter_dialog}
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingWhatIHaveBuiltSectionV1;
