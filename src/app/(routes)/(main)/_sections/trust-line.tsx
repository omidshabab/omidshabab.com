import SectionWrapper from "@/components/section-wrapper";
import { getTranslations } from "next-intl/server";

const LandingTrustLineSectionV1 = async () => {
  const t = await getTranslations("trust_line");

  return (
    <SectionWrapper className="justify-center items-center md:pt-10 md:pb-10">
      <div className="max-w-xl">
        <div className="flex flex-col items-center gap-y-1.5 text-center">
          <span className="text-[20px] leading-8 opacity-70">
            {t("prefix")}
          </span>
          <span className="text-[22px] leading-8 text-primary bg-primary/5">
            {t("highlight")}
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingTrustLineSectionV1;
