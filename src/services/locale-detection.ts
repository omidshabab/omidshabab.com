import type { Locale } from "@/config/locale";

const PERSIAN_COUNTRIES = new Set(["IR", "AF"]);
const PERSIAN_TIMEZONES = ["Asia/Tehran", "Asia/Kabul"];

type VisitorSignals = {
  country?: string | null;
  timezone?: string | null;
  acceptLanguage?: string | null;
};

/**
 * The device language only counts when it is the visitor's top choice, so a
 * German browser with a stray `fa` at q=0.3 does not switch the site.
 */
function topDeviceLanguage(header: string | null | undefined): "fa" | "en" | null {
  if (!header) {
    return null;
  }

  const entries = header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const qualityParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qualityParam
        ? Number.parseFloat(qualityParam.trim().slice(2))
        : 1;

      return {
        tag: tag.trim().toLowerCase(),
        quality: Number.isFinite(quality) ? quality : 0,
        index,
      };
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  const primary = entries[0]?.tag.split("-")[0];

  if (primary === "fa") {
    return "fa";
  }

  if (primary === "en") {
    return "en";
  }

  return null;
}

/**
 * Persian wins when the device asks for it or the visitor sits in a
 * Persian-speaking region. English only wins when the device asks for it and
 * the visitor is elsewhere. `null` means "no signal, use the default".
 *
 * The region check runs before an English device on purpose: a phone set to
 * English inside Iran belongs to an audience that reads Persian.
 */
export function detectLocale({
  country,
  timezone,
  acceptLanguage,
}: VisitorSignals): Locale | null {
  const deviceLanguage = topDeviceLanguage(acceptLanguage);

  if (deviceLanguage === "fa") {
    return "fa";
  }

  const normalizedCountry = country?.trim().toUpperCase() ?? "";
  const normalizedTimezone = timezone?.trim() ?? "";
  const persianRegion =
    PERSIAN_COUNTRIES.has(normalizedCountry) ||
    PERSIAN_TIMEZONES.some((persianTimezone) =>
      normalizedTimezone.startsWith(persianTimezone),
    );

  if (persianRegion) {
    return "fa";
  }

  if (deviceLanguage === "en") {
    return "en";
  }

  return null;
}
