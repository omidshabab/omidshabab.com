"use client";

import RegistrationForm from "@/components/registration-form";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

/**
 * The website's newsletter CTA. Every section used to repeat the same dialog
 * copy; it now lives in `translations` so Persian pages read the same thing.
 */
const NewsletterForm = ({
  cta_location,
  webhookUrl,
}: {
  cta_location: string;
  webhookUrl?: string;
}) => {
  const t = useTranslations("registration_form");
  const tCta = useTranslations("cta");

  const dialog_title: ReactNode = t.rich("dialog_title", {
    accent: (chunks) => <span className="text-primary">{chunks}</span>,
  });

  return (
    <RegistrationForm
      primary_cta={tCta("follow_build")}
      cta_location={cta_location}
      webhookUrl={webhookUrl}
      source="website"
      dialog_title={dialog_title}
      dialog_description={t("dialog_description")}
      submit_label={tCta("follow_build")}
    />
  );
};

export default NewsletterForm;
