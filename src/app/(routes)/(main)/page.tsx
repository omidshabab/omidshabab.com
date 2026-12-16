import WindowLayout from "@/components/window-layout";
import LandingHeroSectionV1 from "./_sections/hero";
import LandingTrustLineSectionV1 from "./_sections/trust-line";
import LandingWhatImBuildingSectionV1 from "./_sections/what-im-building";
import LandingAgentsSectionV1 from "./_sections/agents";
import LandingThreeDreamOutcomeBlocksSectionV1 from "./_sections/three-dream-outcome-blocks";
import LandingAudienceSectionV1 from "./_sections/who-this-is-for";
import LandingWhatIHaveBuiltSectionV1 from "./_sections/what-ive-built";
import LandingHowItWorksSectionV1 from "./_sections/how-it-works";
import LandingFAQSectionV1 from "./_sections/faq";
import LandingFinalCTASectionV1 from "./_sections/final-cta";

const Page = () => {
  return (
    <WindowLayout>
      <LandingHeroSectionV1 webhookUrl={process.env.WEBHOOK_URL} />

      <LandingTrustLineSectionV1 />

      <LandingWhatImBuildingSectionV1
        webhookUrl={process.env.WEBHOOK_URL}
      />

      <LandingAgentsSectionV1 />

      <LandingThreeDreamOutcomeBlocksSectionV1
        webhookUrl={process.env.WEBHOOK_URL}
      />

      <LandingAudienceSectionV1 />

      <LandingWhatIHaveBuiltSectionV1 webhookUrl={process.env.WEBHOOK_URL} />

      <LandingHowItWorksSectionV1 webhookUrl={process.env.WEBHOOK_URL} />

      <LandingFAQSectionV1 />

      <LandingFinalCTASectionV1 webhookUrl={process.env.WEBHOOK_URL} />
    </WindowLayout>
  );
};

export default Page;
