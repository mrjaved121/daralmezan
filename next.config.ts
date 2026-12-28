import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * Security headers, sent with every page and file.
 * They are also a sign of a well-kept site for search engines and browsers.
 */
const securityHeaders = [
  // Always use https. Starts to work once the site is live on https.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Nobody may show this site inside a frame on another site (stops fake copies).
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Do not tell visitors which software runs the site.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The business was renamed from Dar Al Mezan to BizzAxiss.
  // Old addresses (daralmezan.com) and www. go to the same page on bizzaxiss.com.
  async redirects() {
    return [
      // The WPS & Payroll service page was merged into the WPS landing page (28 Dec 2026).
      {
        source: "/:locale(en|ar)/services/wps-payroll",
        destination: "/:locale/wps-salary-processing-dubai",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?daralmezan\\.com" }],
        destination: "https://bizzaxiss.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.bizzaxiss\\.com" }],
        destination: "https://bizzaxiss.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
