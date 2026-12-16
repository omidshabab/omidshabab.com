"use client";

import SectionWrapper from "@/components/section-wrapper";
import Image from "next/image";
import { useTranslations } from "next-intl";

const agents = [
  "lisa",
  "product-manager",
  "product-designer",
  "finance",
  "developer",
  "cofounder",
  "general-manager",
  "sales",
  "marketing",
  "growth",
  "support",
  "security",
  "customer-success",
  "demand-gen",
  "scriptwriter",
  "copywriter",
] as const;

const LandingAgentsSectionV1 = () => {
  const t = useTranslations("agents");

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
          <p className="text-center">{t("intro")}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
          {agents.map((id) => (
            <div
              key={id}
              className="flex flex-col items-center text-center gap-y-2.5 rounded-3xl border border-primary/5 bg-primary/[1%] px-3 py-5"
            >
              <Image
                src={`/images/agents/${id}.webp`}
                alt={t(`list.${id}.name`)}
                width={96}
                height={96}
                className="h-20 w-20 rounded-full object-cover border border-primary/10"
              />
              <div className="flex flex-col gap-y-0.5">
                <span className="text-secondary text-[18px] leading-tight">
                  {t(`list.${id}.name`)}
                </span>
                <span className="text-[15px] leading-tight opacity-70">
                  {t(`list.${id}.role`)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LandingAgentsSectionV1;
