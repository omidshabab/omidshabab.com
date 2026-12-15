import localFont from "next/font/local";

/*
  -- ENGLISH FONTS --
  Pally covers Latin characters and digits. Its unicode-range is limited to
  Latin/punctuation so the browser never tries to render Persian with it (or
  with its metric fallback, which is local Arial and looks wrong for Farsi).
*/
export const pally = localFont({
  src: [
    {
      path: "../assets/fonts/en/Pally/Pally-Regular.ttf",
    },
  ],
  variable: "--font-english",
  display: "swap",
  // The automatic metric fallback is local Arial, which claims every codepoint
  // and hijacks Persian before Estedad is reached. We supply our own pairing.
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-024F, U+0259, U+02B0-02FF, U+0300-036F, U+1E00-1EFF, U+2000-200B, U+200E-206F, U+20A0-20CF, U+2100-214F, U+2190-21BB, U+2212, U+2215, U+FEFF, U+FFFD" }],
});

/*
  -- PERSIAN FONTS --
  Estedad 7 (FD build) covers Persian/Arabic characters and Farsi digits.
  It only claims the Arabic-script ranges plus ZWNJ/ZWNJ, so Persian text
  always reaches Estedad while Latin inside Persian copy still uses Pally.
*/
export const estedad = localFont({
  src: [
    {
      path: "../assets/fonts/fa/Estedad/Estedad-Regular.ttf",
    },
  ],
  variable: "--font-persian",
  display: "swap",
  // The automatic metric fallback is local Arial, which claims every codepoint
  // and hijacks Persian before Estedad is reached. We supply our own pairing.
  adjustFontFallback: false,
  // U+0020 / U+00A0 are claimed on purpose: for Persian copy the word space
  // must come from Estedad, whose space is 0.2em. Pally's space is 0.13em and
  // makes Persian words look glued together.
  declarations: [{ prop: "unicode-range", value: "U+0020, U+00A0, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200D, U+FB50-FDFF, U+FE70-FEFF" }],
});

// FUNCTIONS
/**
 * Font variables applied to <body>. Both fonts are always in the stack; the
 * unicode-ranges above decide which one draws which character.
 */
export function LangFont(_locale?: string): string {
  return `${pally.variable} ${estedad.variable}`;
}

export function LangDir(locale: string): "ltr" | "rtl" {
  return locale === "fa" ? "rtl" : "ltr";
}

/** Negative tracking on every locale, Persian included. */
export function LangBodyClass(_locale?: string): string {
  return "antialiased tracking-tighter";
}
