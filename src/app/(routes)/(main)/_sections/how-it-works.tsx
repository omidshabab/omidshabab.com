"use client";

import RegistrationForm from "@/components/registration-form";
import SectionWrapper from "@/components/section-wrapper";
import { FootprintsIcon } from "lucide-react";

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

const LandingHowItWorksSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <SectionWrapper className="justify-center items-center">
      <div className="flex flex-col gap-y-8 items-center">
        <div className="flex flex-col max-w-2xl gap-y-2.5 items-center">
          <h2 className="text-center">
            The ACTUAL{" "}
            <span className="text-primary bg-primary/5">Rhythm Behind It</span>
          </h2>
        </div>

        <RegistrationForm
          primary_cta="Follow Build — Now"
          cta_location="how-i-build"
          webhookUrl={webhookUrl}
          source="website"
          {...newsletter_dialog}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-5 mt-5">
          {/* —— COL #1 —— */}
          <div className="flex flex-col col-span-1 h-min gap-y-3 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5">
            <FootprintsIcon className="text-primary" />{" "}
            <h5 className="leading-tight text-secondary">
              <span className="text-primary bg-primary/5">Step 1 —</span> Ship
              First
            </h5>
            <span className="leading-8 text-secondary/80 text-[22px]">
              I build before I report on it — the report reflects what actually
              happened, not a plan I haven&apos;t tested yet
            </span>
          </div>

          {/* —— COL #2 —— */}
          <div className="flex flex-col col-span-1 h-min gap-y-3 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5">
            <FootprintsIcon className="text-primary" />{" "}
            <h5 className="leading-tight text-secondary">
              <span className="text-primary bg-primary/5">Step 2 —</span>{" "}
              Report Weekly
            </h5>
            <span className="leading-8 text-secondary/80 text-[22px]">
              Every week, a REAL report on what happened — numbers included,
              wins and misses both
            </span>
          </div>

          {/* —— COL #3 —— */}
          <div className="flex flex-col col-span-1 h-min gap-y-3 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5">
            <FootprintsIcon className="text-primary" />{" "}
            <h5 className="leading-tight text-secondary">
              <span className="text-primary bg-primary/5">Step 3 —</span>{" "}
              Adjust in Public
            </h5>
            <span className="leading-8 text-secondary/80 text-[22px]">
              When something changes based on what a week&apos;s numbers or
              feedback show, that change goes in the next report too — not
              quietly folded in like it was the plan all along
            </span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingHowItWorksSectionV1;
