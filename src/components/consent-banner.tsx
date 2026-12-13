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
      className="fixed bottom-28 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 flex flex-col gap-y-2.5 rounded-3xl border border-primary/10 bg-white/50 backdrop-blur-3xl px-5 py-4 text-secondary/90"
    >
      <p className="text-[20px]">{t("message")}</p>
      <div className="flex gap-x-2.5 justify-end text-[16px] mt-2.5">
        <Button
          type="button"
          variant="secondary"
          onClick={() => choose("denied")}
          className="text-[18px] border px-5"
        >
          {t("decline")}
        </Button>
        <Button
          type="button"
          onClick={() => choose("granted")}
          className="text-[18px] px-5"
        >
          {t("accept")}
        </Button>
      </div>
    </div>
  );
}
