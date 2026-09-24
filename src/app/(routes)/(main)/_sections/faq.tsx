import SectionWrapper from "@/components/section-wrapper";
import FaqAccordion from "@/components/faq-accordion";
import { Button } from "@/components/button";
import Link from "next/link";

const items = [
  {
    value: "q1",
    question: "Is This Just Marketing for Dastyare Social?",
    answer:
      "Some overlap is unavoidable — I'm literally building Dastyare Social, so it comes up — But this isn't structured as a funnel — It's a real account of the build, published whether or not a given week makes the product look good",
  },
  {
    value: "q2",
    question: "How Often Do You Actually Post?",
    answer: "A few times a week",
  },
  {
    value: "q3",
    question: "What's Your Background — How'd You Get Into This?",
    answer:
      "I'm a self-taught builder — I spent years shipping products without ever building the audience or reach to go with them — strong on the technical side, invisible everywhere else — Dastyare Social exists to fix that gap, for me and for other founders in the same position",
  },
  {
    value: "q4",
    question: "Are You Raising Right Now?",
    answer: "Not right now",
  },
  {
    value: "q5",
    question:
      "What Makes Your Read on Building Different From Other Founder Content?",
    answer:
      "Most founder content is written to look finished — This isn't — it's a real-time report, including the weeks that don't go well, because I decided a while back that an inaccurate picture wasn't worth putting out anymore",
  },
  {
    value: "q6",
    question: "Can I Reach Out Directly?",
    answer:
      "Yes — drop me an email at hey@omidshabab.com — I read everything",
  },
];

const LandingFAQSectionV1 = () => {
  return (
    <SectionWrapper className="justify-center items-center md:pb-10">
      <div className="max-w-2xl w-full flex flex-col items-center gap-y-2.5">
        <div className="flex flex-col gap-y-1.5 pb-5 max-w-xl">
          <h2 className="text-center">
            One of These Is{" "}
            <span className="text-primary">Probably Your Question</span>
          </h2>
        </div>

        <FaqAccordion items={items} className="max-w-5xl w-full" />

        <div className="max-w-md text-center pt-5 flex flex-col gap-y-2.5 items-center">
          <h3>
            Still Have{" "}
            <span className="text-primary">Questions? —</span>
          </h3>
          <p className="text-[18px]">
            Can&apos;t find what you&apos;re looking for — Reach out directly —
            I read everything
          </p>

          <div className="pt-5">
            <Link href="mailto:hey@omidshabab.com">
              <Button variant="secondary" className="text-[18px] px-3.5 border">
                hey@omidshabab.com —
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingFAQSectionV1;
