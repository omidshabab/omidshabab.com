"use client";

import RegistrationForm from "@/components/registration-form";
import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";

const value_props = [
  "Weekly build-in-public reports — real numbers, not highlight reels",
  "The actual playbook behind Dastyare Social, as it's being built, not after the fact",
  "A founder's honest read on what's working and what isn't, published before I know which one it'll turn out to be",
];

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

const LandingHeroSectionV1 = ({ webhookUrl }: { webhookUrl?: string }) => {
  return (
    <SectionWrapper className="md:pt-0 border-0">
      <div className="flex flex-col flex-1 gap-y-8">
        <div className="flex flex-col gap-y-1.5">
          <h2>
            I&apos;m Building Dastyare Social in Public —{" "}
            <span className="text-primary">
              Here&apos;s What That ACTUALLY Looks Like
            </span>
          </h2>
          <p>
            Stop watching founders talk about building — Start watching one
            actually do it — the real numbers, the real mistakes, the decisions
            made in real time
          </p>
          <div className="flex flex-col gap-y-1">
            {value_props.map((value, index) => (
              <p key={index}>— {value}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-y-2.5 items-start">
          <RegistrationForm
            primary_cta="Follow Build — Now"
            cta_location="hero"
            webhookUrl={webhookUrl}
            source="website"
            {...newsletter_dialog}
          />

          <div className="text-[18px] opacity-80 leading-6.5">
            No spam — just the weekly build-in-public report
          </div>
        </div>
      </div>

      <div
        onContextMenu={(e) => e.preventDefault()}
        className="aspect-3/4 flex-1 bg-primary/[1%] border-2 border-primary/5"
      >
        <Image
          width={896}
          height={1200}
          src="/images/sections/home-hero.webp"
          loading="eager"
          alt="Personal brands connecting on Dastyare Social"
          className="px-1 py-1 aspect-3/4 object-cover"
        />
      </div>
    </SectionWrapper>
  );
};

export default LandingHeroSectionV1;
