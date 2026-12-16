"use client";

import { useState } from "react";
import { setPostHogConsent } from "@/lib/posthog";
import type { PostHogConsent } from "@/lib/posthog";
import { Button } from "./button";
import { useTranslations } from "next-intl";

export function ConsentBanner({
  initialConsent,
}: {
  initialConsent?: "granted" | "denied";
}) {
  const [consent, setConsent] = useState<PostHogConsent | null>(
    initialConsent === "granted" || initialConsent === "denied"
      ? initialConsent
      : null,
  );

  const t = useTranslations("consent");

  if (consent !== null) {
    return null;
  }

  const choose = (next: PostHogConsent) => {
    // Close the banner first. Analytics is optional, so a PostHog key that is
    // missing (or broken) can never leave the banner stuck on screen.
    setConsent(next);

    try {
      setPostHogConsent(next);
    } catch {
      // Ignored on purpose: the visitor's choice above is what matters.
    }
  };

  return (
    <div
      data-ph-exclude-click
      className="absolute bottom-[25px] left-1/2 z-50 w-[min(93vw,460px)] -translate-x-1/2 flex items-start gap-x-3 sm:flex-col sm:items-stretch sm:gap-y-2 liquid-glass rounded-2xl sm:rounded-3xl px-4 py-3 sm:px-5 sm:py-4 text-secondary/90"
    >
      <p className="flex-1 text-[14px] leading-[1.55] sm:text-[18px] sm:leading-[1.6]">
        {t("message")}
      </p>
      {/* Phones get the buttons stacked beside the text so the banner stays a
          short bar and does not cover the page under it. */}
      <div className="flex shrink-0 flex-col gap-y-1.5 sm:mt-2.5 sm:flex-row sm:justify-end sm:gap-x-2.5 sm:gap-y-0">
        <Button
          type="button"
          onClick={() => choose("granted")}
          className="text-[14px] px-3 sm:text-[18px] sm:px-5"
        >
          {t("accept")}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => choose("denied")}
          className="text-[14px] border px-3 sm:text-[18px] sm:px-5"
        >
          {t("decline")}
        </Button>
      </div>
    </div>
  );
}
