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

const formProps = {
  primary_cta: "Follow Build — Now",
  source: "website",
  ...newsletter_dialog,
};

const LandingThreeDreamOutcomeBlocksSectionV1 = ({
  webhookUrl,
}: {
  webhookUrl?: string;
}) => {
  return (
    <>
      <SectionWrapper className="md:flex-row-reverse">
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">
              See the Actual Decisions, Not Just the Outcomes
            </p>
            <h2>Every Major Call, Explained as It&apos;s Made</h2>
            <p>
              Example: I split the Website Template out as its own standalone
              offer, separate from the full Personal Brand Launch Package,
              instead of only selling the bundle — That kind of call — and the
              reasoning behind it — is exactly what shows up here as it happens
            </p>
          </div>

          <RegistrationForm
            {...formProps}
            cta_location="value-block-1"
            webhookUrl={webhookUrl}
          />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src="/images/sections/home-value-1.webp"
            alt="Connect with founders, professionals, and personal brands"
            className="px-1 py-1 aspect-3/4 object-cover"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">
              A REAL Weekly Rhythm, Not a One-Off Post
            </p>
            <h2>Weekly Build-In-Public Reports</h2>
            <p>
              Every week, a REAL report — what shipped, what didn&apos;t, what
              the numbers actually said — Dual purpose: it holds me accountable,
              and it gives you an unfiltered read on what building this
              actually looks like
            </p>
          </div>

          <RegistrationForm
            {...formProps}
            cta_location="value-block-2"
            webhookUrl={webhookUrl}
          />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src="/images/sections/home-value-2.webp"
            alt="Discovery that gets personal brands found on Google and AI search"
            className="px-1 py-1 aspect-3/4 object-cover"
          />
        </div>
      </SectionWrapper>

      <SectionWrapper className="md:flex-row-reverse">
        <div className="flex flex-col flex-1 gap-y-8 items-start">
          <div className="flex flex-col gap-y-1.5">
            <p className="text-[20px]">
              A Founder&apos;s Perspective You Can Actually Use
            </p>
            <h2>Not Just My Story — A Playbook</h2>
            <p>
              Building the product and building the personal brand around it
              aren&apos;t two separate jobs — I&apos;m doing both at once, on
              purpose, so they compound instead of competing for my attention —
              Following this means watching that actually work (or not) in real
              time, not reading a framework about it after the fact
            </p>
          </div>

          <RegistrationForm
            {...formProps}
            cta_location="value-block-3"
            webhookUrl={webhookUrl}
          />
        </div>

        <div
          onContextMenu={(e) => e.preventDefault()}
          className="aspect-3/4 flex-1 bg-primary/[1%] border-2 border-primary/5"
        >
          <Image
            width={896}
            height={1200}
            src="/images/sections/home-value-3.webp"
            alt="Turn connections into clients, collaborators, and opportunities"
            className="px-1 py-1 aspect-3/4 object-cover"
          />
        </div>
      </SectionWrapper>
    </>
  );
};

export default LandingThreeDreamOutcomeBlocksSectionV1;
