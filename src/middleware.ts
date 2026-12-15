import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE_NAME,
} from "@/config/locale";
import { detectLocale } from "@/services/locale-detection";

const ONE_YEAR = 60 * 60 * 24 * 365;

const cookieOptions = {
  path: "/",
  maxAge: ONE_YEAR,
  sameSite: "lax" as const,
};

/** Replaces an existing NEXT_LOCALE instead of piling a second one up. */
function withLocaleCookie(header: string | null, locale: string): string {
  const kept = (header ?? "")
    .split(";")
    .map((part) => part.trim())
    .filter(
      (part) => part.length > 0 && !part.startsWith(`${LOCALE_COOKIE_NAME}=`),
    );

  kept.push(`${LOCALE_COOKIE_NAME}=${locale}`);

  return kept.join("; ");
}

/**
 * Locale resolution:
 *   1. `?lang=fa` (or `?locale=fa`) switches language, stores it in the
 *      NEXT_LOCALE cookie for a year, then removes the param from the URL.
 *   2. The cookie is the source of truth on later visits.
 *   3. Without a cookie the visitor's country, timezone and device language
 *      pick the language once, and that choice is stored for the next visit.
 */
export default function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const requested =
    nextUrl.searchParams.get("lang") ?? nextUrl.searchParams.get("locale");

  if (requested && isLocale(requested)) {
    const url = nextUrl.clone();
    url.searchParams.delete("lang");
    url.searchParams.delete("locale");

    const response = NextResponse.redirect(url);
    response.cookies.set(LOCALE_COOKIE_NAME, requested, cookieOptions);
    return response;
  }

  const stored = request.cookies.get(LOCALE_COOKIE_NAME)?.value;

  if (isLocale(stored)) {
    return NextResponse.next();
  }

  const detected = detectLocale({
    country: request.headers.get("x-vercel-ip-country"),
    timezone: request.headers.get("x-vercel-ip-timezone"),
    acceptLanguage: request.headers.get("accept-language"),
  });

  if (!detected) {
    if (!stored) {
      return NextResponse.next();
    }

    // Stored value was not a locale we know, so replace it with the default.
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE_NAME, defaultLocale, cookieOptions);
    return response;
  }

  // Serve this very request in the detected language, not only the next one.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(
    "cookie",
    withLocaleCookie(request.headers.get("cookie"), detected),
  );

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.cookies.set(LOCALE_COOKIE_NAME, detected, cookieOptions);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.[^/]+$).*)"],
};
