import type { NextConfig } from "next";

import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n.ts");

const nextConfig: NextConfig = {
  /* config options here */
  // Dev-only: Next blocks dev assets (JS chunks, HMR) from origins that are not
  // listed here. A bare "*" does not work as a wildcard - it replaces the
  // default same-origin allow-list and matches nothing, which leaves every page
  // unhydrated (modals dead, consent banner stuck). List the real hosts instead.
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "*.localhost",
    "*.kiri.localhost",
    "192.168.1.131",
  ],
  reactCompiler: true,
  experimental: {
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
