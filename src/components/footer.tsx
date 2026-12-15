"use client";

import Link from "next/link";
import SectionWrapper from "./section-wrapper";
import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("footer");

  return (
    <SectionWrapper className="text-center select-none justify-center md:items-center md:pt-10 md:pb-10">
      <div className="flex flex-col gap-y-3.5">
        <div className="flex flex-col md:flex-row gap-x-5 items-center justify-center">
          <p className="flex flex-wrap justify-center items-center md:flex-row">
            {t("copyright")}&nbsp;<span className="text-[20px]">@</span>&nbsp;
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://omidshabab.vercel.app"
              className="text-primary hover:opacity-60"
            >
              {t("brand")}
            </Link>
          </p>

          <div className="flex flex-wrap justify-center items-center gap-x-1.5 text-[20px]">
            <p className="hidden md:block text-[16px]">/</p>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/omidshabab"
              className="hover:text-primary"
            >
              {t("socials.github")}
            </Link>
            .
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://instagram.com/omidshabab_channel"
              className="hover:text-primary"
            >
              {t("socials.instagram")}
            </Link>
            .
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.tiktok.com/@omidshabab_channel"
              className="hover:text-primary"
            >
              {t("socials.tiktok")}
            </Link>
            .
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://x.com/omidshabab_com"
              className="hover:text-primary"
            >
              {t("socials.twitter")}
            </Link>
            .
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.youtube.com/@omidshabab_channel"
              className="hover:text-primary"
            >
              {t("socials.youtube")}
            </Link>
            .
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/omid-shabab/"
              className="hover:text-primary"
            >
              {t("socials.linkedin")}
            </Link>
          </div>
        </div>
        <p className="text-lg text-secondary/60">{t("disclaimer")}</p>
      </div>
    </SectionWrapper>
  );
};

export default Footer;
