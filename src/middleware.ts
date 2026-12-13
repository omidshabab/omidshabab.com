import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE_NAME,
} from "@/config/locale";

const ONE_YEAR = 60 * 60 * 24 * 365;

const cookieOptions = {
  path: "/",
  maxAge: ONE_YEAR,
  sameSite: "lax" as const,
};

/**
 * Locale resolution:
 *   1. `?lang=fa` (or `?locale=fa`) switches language, stores it in the
 *      NEXT_LOCALE cookie for a year, then removes the param from the URL.
 *   2. The cookie is the source of truth on later visits.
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

  if (stored && !isLocale(stored)) {
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE_NAME, defaultLocale, cookieOptions);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.[^/]+$).*)"],
};
