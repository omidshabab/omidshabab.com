"use client";

import { Button } from "@/components/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/dialog";
import { Field, FieldGroup } from "@/components/field";
import { Input } from "@/components/input";
import { capture, captureException, identify } from "@/lib/posthog";
import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { ReactNode } from "react";

const sanitizeText = (value: string) =>
  value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const containsSuspiciousContent = (value: string) =>
  /<\s*(script|style|iframe|object|embed|svg|img|link|meta)\b|javascript:|on\w+\s*=|[\u0000-\u001F\u007F]/i.test(
    value,
  );

const validateName = (
  value: string,
):
  | { ok: false; message: string }
  | { ok: true; sanitized: string; first_name: string; last_name: string } => {
  const sanitized = sanitizeText(value);

  if (!sanitized) {
    return { ok: false, message: "name_required" };
  }

  if (containsSuspiciousContent(sanitized)) {
    return { ok: false, message: "name_plain_text" };
  }

  const parts = sanitized.split(/\s+/).filter(Boolean);

  if (parts.length < 2) {
    return { ok: false, message: "name_full" };
  }

  return {
    ok: true,
    sanitized,
    first_name: parts[0],
    last_name: parts.slice(1).join(" "),
  };
};

const validateEmail = (
  value: string,
): { ok: false; message: string } | { ok: true; sanitized: string } => {
  const sanitized = sanitizeText(value).toLowerCase();

  if (!sanitized) {
    return { ok: false, message: "email_required" };
  }

  if (containsSuspiciousContent(sanitized)) {
    return { ok: false, message: "email_plain_text" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  if (!emailRegex.test(sanitized)) {
    return { ok: false, message: "email_invalid" };
  }

  return { ok: true, sanitized };
};

const validatePhone = (
  value: string,
): { ok: false; message: string } | { ok: true; sanitized: string } => {
  const sanitized = sanitizeText(value);

  if (!sanitized) {
    return { ok: true, sanitized: "" };
  }

  if (containsSuspiciousContent(sanitized)) {
    return { ok: false, message: "phone_invalid" };
  }

  const phoneRegex = /^[+()\d\s-]{4,20}$/;

  if (!phoneRegex.test(sanitized)) {
    return { ok: false, message: "phone_invalid" };
  }

  return { ok: true, sanitized };
};

const RegistrationForm = ({
  primary_cta,
  cta_location = "unknown",
  webhookUrl,
  emailOnly = false,
  source = "website",
  triggerVariant = "primary",
  dialog_title,
  dialog_description,
  continue_label,
  submit_label,
}: {
  primary_cta: string;
  cta_location?: string;
  webhookUrl?: string;
  emailOnly?: boolean;
  source?: string;
  triggerVariant?: "primary" | "secondary";
  dialog_title?: ReactNode;
  dialog_description?: ReactNode;
  continue_label?: string;
  submit_label?: string;
}) => {
  const t = useTranslations("registration_form");
  const tCta = useTranslations("cta");

  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [name, set_name] = useState("");
  const [email, set_email] = useState("");
  const [phone, set_phone] = useState("");
  const [show_phone_input, set_show_phone_input] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      setError(null);
      setSucceeded(false);
    }
  };

  const routeVariant = pathname?.includes("/v2") ? "v2" : "v1";

  const handleContinue = () => {
    if (emailOnly) {
      void handleSubmit();
      return;
    }

    const nameValidation = validateName(name);
    if (!nameValidation.ok) {
      capture("registration_form_validation_failed", {
        reason: "name",
        stage: "continue",
      });
      setError(t(`errors.${nameValidation.message}`));
      return;
    }

    const emailValidation = validateEmail(email);
    if (!emailValidation.ok) {
      capture("registration_form_validation_failed", {
        reason: "email",
        stage: "continue",
      });
      setError(t(`errors.${emailValidation.message}`));
      return;
    }

    identify(emailValidation.sanitized, {
      name: nameValidation.sanitized,
      stage: "form_started",
    });
    capture("registration_form_continue", {
      variant: routeVariant,
      cta_location,
      stage: "contact_details",
    });
    setError(null);
    set_show_phone_input(true);
  };

  const handleSubmit = async () => {
    if (loading || succeeded) {
      return;
    }

    const nameValidation = emailOnly
      ? { ok: true as const, sanitized: "", first_name: "", last_name: "" }
      : validateName(name);
    if (!nameValidation.ok) {
      capture("registration_form_validation_failed", {
        reason: "name",
        stage: "submit",
      });
      setError(t(`errors.${nameValidation.message}`));
      return;
    }

    const emailValidation = validateEmail(email);
    if (!emailValidation.ok) {
      capture("registration_form_validation_failed", {
        reason: "email",
        stage: "submit",
      });
      setError(t(`errors.${emailValidation.message}`));
      return;
    }

    const phoneValidation = emailOnly
      ? { ok: true as const, sanitized: "" }
      : validatePhone(phone);
    if (!phoneValidation.ok) {
      capture("registration_form_validation_failed", {
        reason: "phone",
        stage: "submit",
      });
      setError(t(`errors.${phoneValidation.message}`));
      return;
    }

    if (!webhookUrl) {
      capture("registration_form_webhook_missing");
      setError(t("errors.webhook_missing"));
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const payload = {
        name: nameValidation.sanitized,
        first_name: nameValidation.first_name,
        last_name: nameValidation.last_name,
        email: emailValidation.sanitized,
        phone: phoneValidation.sanitized,
        source,
      };

      const requestUrl = new URL(webhookUrl);
      Object.entries(payload).forEach(([key, value]) => {
        if (value) {
          requestUrl.searchParams.set(key, value);
        }
      });

      capture("registration_form_submit_attempt", {
        variant: routeVariant,
        cta_location,
        has_phone: Boolean(phoneValidation.sanitized),
      });

      const response = await fetch(requestUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Webhook request failed");
      }

      capture("registration_form_submit_success", {
        variant: routeVariant,
        cta_location,
        has_phone: Boolean(phoneValidation.sanitized),
      });
      identify(emailValidation.sanitized, {
        name: nameValidation.sanitized,
        email: emailValidation.sanitized,
        registered: true,
      });

      if (emailOnly) {
        setSucceeded(true);
        closeTimer.current = window.setTimeout(() => {
          setOpen(false);
        }, 1800);
        return;
      }

      router.push(`/confirmation/${routeVariant}`);
    } catch (error) {
      captureException(error, {
        context: "registration_form_submit",
        variant: routeVariant,
        cta_location,
      });
      setError(
        emailOnly ? t("errors.submit_email") : t("errors.submit_seat"),
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (show_phone_input) {
        void handleSubmit();
      } else {
        handleContinue();
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <div>
          <Button
            variant={triggerVariant}
            onClick={() =>
              capture("registration_cta_clicked", {
                variant: routeVariant,
                cta_location,
              })
            }
          >
            {primary_cta}
          </Button>
        </div>
      </DialogTrigger>
      <DialogContent>
        <div className="flex flex-col justify-center items-center gap-y-2.5 py-6 px-6 w-[350px] border border-secondary/5 rounded-3xl bg-background/50 backdrop-blur-3xl">
          <div className="flex flex-col gap-y-2">
            {emailOnly ? (
              <>
                <div className="text-[25px] leading-8">
                  {t.rich("email_only_title", {
                    accent: (chunks) => (
                      <span className="text-primary">{chunks}</span>
                    ),
                  })}
                </div>
                <div className="text-[20px] opacity-80">
                  {t("email_only_description")}
                </div>
              </>
            ) : (
              <>
                <div className="text-[25px] leading-8">
                  {dialog_title ?? (
                    <>
                      Lock In <span className="text-primary">Your Spot</span>{" "}
                      for Wednesday{" "}
                      <span className="text-primary">— Don&apos;t Lose</span>{" "}
                      Your Seat
                    </>
                  )}
                </div>
                <div className="text-[20px] opacity-80">
                  {dialog_description ??
                    "— registration closes when this week's session starts. Miss it, and you're waiting for the next one"}
                </div>
              </>
            )}
          </div>

          <FieldGroup
            className={cn(
              "w-full gap-y-1.5 mt-2.5",
              show_phone_input && "gap-y-3.5",
            )}
          >
            {!emailOnly && (
              <Field className="flex flex-col gap-y-0.5">
                <div className="select-none ps-5 text-sm tracking-[-0.8px] text-secondary/60">
                  {t("fields.name")}
                </div>
                <Input
                  id="fieldgroup-name"
                  type="text"
                  placeholder={t("placeholders.name")}
                  value={name}
                  onChange={(e) => set_name(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  autoFocus
                  autoComplete="name"
                  maxLength={80}
                />
              </Field>
            )}

            <Field className="flex flex-col gap-y-0.5">
              <div className="select-none ps-5 text-sm tracking-[-0.8px] text-secondary/60">
                {t("fields.email")}
              </div>
              <Input
                id="fieldgroup-email"
                type="email"
                inputMode="email"
                placeholder={t("placeholders.email")}
                value={email}
                onChange={(e) => set_email(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                autoComplete="email"
                maxLength={120}
              />
            </Field>

            <div
              className={`
                transition-all duration-300 ease-in-out
                overflow-hidden
                ${show_phone_input && !emailOnly ? "opacity-100 translate-y-0" : "max-h-0 opacity-0 translate-y-2"}
              `}
            >
              <Field className="flex flex-col gap-y-0.5">
                <div className="select-none ps-5 text-sm tracking-[-0.8px] text-secondary/60">
                  {t("fields.phone")}
                </div>
                <Input
                  id="fieldgroup-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder={t("placeholders.phone")}
                  value={phone}
                  onChange={(e) => set_phone(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  autoComplete="tel"
                  maxLength={20}
                />
              </Field>
            </div>

            {error && (
              <div className="text-sm tracking-[-0.8px] text-primary ps-5 -mt-2">
                {error}
              </div>
            )}

            <Field orientation="horizontal">
              <Button
                type="submit"
                variant="primary"
                disabled={loading || succeeded}
                onClick={() => {
                  if (show_phone_input && !emailOnly) {
                    void handleSubmit();
                  } else {
                    handleContinue();
                  }
                }}
                className={cn("w-full mt-2.5", show_phone_input && "mt-5")}
              >
                {emailOnly
                  ? loading
                    ? t("sending")
                    : succeeded
                      ? t("on_list")
                      : t("notify")
                  : show_phone_input
                    ? (submit_label ?? t("submit"))
                    : (continue_label ?? t("continue"))}
              </Button>
            </Field>
          </FieldGroup>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RegistrationForm;
