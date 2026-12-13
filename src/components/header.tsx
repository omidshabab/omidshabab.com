"use client";

import { Button } from "@/components/button";
import RegistrationForm from "@/components/registration-form";
import { routes } from "@/config/routes";
import { GITHUB_REPO_URL } from "@/lib/constants";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = ({ webhookUrl }: { webhookUrl?: string }) => {
  const pathname = usePathname();
  const isCreatorStudio = pathname?.includes("creator-studio");

  const t = useTranslations("header");
  const tCta = useTranslations("cta");
  const tForm = useTranslations("registration_form");
  const locale = useLocale();

  return (
    <div className="sticky top-0 backdrop-blur-xl flex gap-x-2.5 bg-primary/[1%] border-b border-primary/10 px-5 pt-5 select-none z-50">
      <Link
        href={routes.default}
        className="flex shrink-0 items-center gap-x-2.5 pb-2.5 cursor-pointer"
      >
        <div className="shrink-0 p-0.5 border border-primary/15 rounded-full">
          <Image
            src="/profile-image.png"
            alt="profile"
            loading="lazy"
            width={50}
            height={50}
            className="aspect-square h-[50px] w-[50px] shrink-0 rounded-full"
          />
        </div>

        <div className="text-xl leading-normal">
          {t("name")}
          <span className="text-sm">
            <span className="ps-1.5 pe-1.5">
              {locale === "fa" ? "—" : "—/"}
            </span>
            {t("role")}
          </span>
        </div>
      </Link>

      <div className="pb-2.5"></div>

      <div className="flex-1" />

      <div className="hidden min-[450px]:flex items-center pb-2.5">
        {isCreatorStudio ? (
          <Button asChild variant="secondary">
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
              {t("github_cta")}
            </a>
          </Button>
        ) : (
          <RegistrationForm
            primary_cta={tCta("follow_build")}
            cta_location="header"
            webhookUrl={webhookUrl}
            source="website"
            triggerVariant="secondary"
            dialog_title={tForm.rich("dialog_title", {
              accent: (chunks) => <span className="text-primary">{chunks}</span>,
            })}
            dialog_description={tForm("dialog_description")}
            submit_label={tCta("follow_build")}
          />
        )}
      </div>

    </div>
  );
};

export default Header;
