import SectionWrapper from "@/components/section-wrapper";
import { getTranslations } from "next-intl/server";

const LandingTrustLineSectionV1 = async () => {
  const t = await getTranslations("trust_line");

  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="max-w-md">
        <div className="text-center text-[22px] leading-8">
          {t("prefix")}{" "}
          <span className="text-primary bg-primary/5">{t("highlight")}</span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingTrustLineSectionV1;
