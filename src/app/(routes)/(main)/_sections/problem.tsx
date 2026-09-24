"use client";

import RegistrationForm from "@/components/registration-form";
import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";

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

const LandingProblemSectionV1 = ({ webhookUrl }: { webhookUrl?: string }) => {
  return (
    <SectionWrapper>
      <div className="flex flex-col flex-1 gap-y-8 items-start">
        <div className="flex flex-col gap-y-1.5">
          <h2>
            Most &quot;Building In Public&quot;{" "}
            <span className="text-primary">
              Is Just Marketing With EXTRA STEPS
            </span>
          </h2>
          <p>
            Most founder content is curated after the fact — the win gets
            posted, the six failed attempts before it don&apos;t — That&apos;s
            not transparency, it&apos;s a highlight reel with a
            founder&apos;s name on it — I do this differently because
            I&apos;ve lived the alternative: I spent years building without
            giving anyone — not followers, not myself — an honest picture of
            what was actually happening — I decided that stops now — Nothing
            starts without a way to track it and report on it, every week,
            whether the week was good or not
          </p>
        </div>

        <RegistrationForm
          primary_cta="Follow Build — Now"
          cta_location="problem"
          webhookUrl={webhookUrl}
          source="website"
          {...newsletter_dialog}
        />
      </div>

      <div
        onContextMenu={(e) => e.preventDefault()}
        className="aspect-3/4 flex-1 bg-primary/[1%] border-2 border-primary/5"
      >
        <Image
          width={896}
          height={1200}
          src="/images/sections/home-problem.webp"
          alt="Personal brand buried in a noisy general feed"
          className="px-1 py-1 aspect-3/4 object-cover"
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingProblemSectionV1;
