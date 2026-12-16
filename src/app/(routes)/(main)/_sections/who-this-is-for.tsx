"use client";

import SectionWrapper from "@/components/section-wrapper";
import { useTranslations } from "next-intl";

const items = ["founders", "builders", "backers"] as const;

const LandingAudienceSectionV1 = () => {
  const t = useTranslations("audience");

  return (
    <SectionWrapper className="justify-center items-center">
      <div className="flex flex-col gap-y-8 items-center w-full">
        <div className="flex flex-col max-w-2xl gap-y-2.5 items-center">
          <h2 className="text-center">
            {t("heading_prefix")}{" "}
            <span className="text-primary bg-primary/5">
              {t("heading_highlight")}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-5 w-full">
          {items.map((item) => (
            <div
              key={item}
              className="flex flex-col col-span-1 h-min gap-y-3 rounded-3xl border border-primary/5 bg-primary/[1%] px-5 py-4.5"
            >
              <h5 className="leading-tight text-secondary">
                <span className="text-primary bg-primary/5">
                  {t(`items.${item}.title`)}
                </span>
              </h5>
              <span className="leading-8 text-secondary/80 text-[22px]">
                {t(`items.${item}.body`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingAudienceSectionV1;
