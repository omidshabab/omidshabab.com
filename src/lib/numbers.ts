const FA_DIGITS = ["\u06F0", "\u06F1", "\u06F2", "\u06F3", "\u06F4", "\u06F5", "\u06F6", "\u06F7", "\u06F8", "\u06F9"];

/** 1234 -> ۱۲۳۴ */
export function toFaDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

/** ۱۲۳۴ -> 1234 */
export function toLatinDigits(value: string): string {
  return value.replace(/[\u06F0-\u06F9]/g, (digit) =>
    String(digit.charCodeAt(0) - 0x06f0),
  );
}

export function localizeDigits(value: string | number, locale: string): string {
  return locale === "fa" ? toFaDigits(value) : String(value);
}

/** Locale-aware number formatting; fa-IR renders Persian digits. */
export function formatNumber(
  value: number,
  locale: string,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", options).format(
    value,
  );
}
