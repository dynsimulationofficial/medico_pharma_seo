import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://*.clarity.ms",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src 'self' https://*.clarity.ms https://*.google-analytics.com${isDevelopment ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    SMTP_HOST: process.env.SMTP_HOST || "",
    SMTP_PORT: process.env.SMTP_PORT || "465",
    SMTP_SECURE: process.env.SMTP_SECURE || "true",
    SMTP_USER: process.env.SMTP_USER || "",
    SMTP_PASS: process.env.SMTP_PASS || "",
    FROM_NAME: process.env.FROM_NAME || "Medicos Pharma",
    FROM_EMAIL: process.env.FROM_EMAIL || "",
    TO_EMAIL: process.env.TO_EMAIL || "",
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://medicos-pharma.com",
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // A stable, long-lived /favicon.ico. The icon used to be served by
        // the App Router file convention (src/app/favicon.ico), which Next
        // fingerprints into "/favicon.ico?<hash>" and serves with
        // "max-age=0, must-revalidate" -- so every build minted a brand new
        // crawlable URL and none of them could be cached. The icon now lives
        // in public/ and is served from one URL with no query string.
        // 30 days, and deliberately NOT `immutable`: the filename carries no
        // content hash, so `immutable` would stop revalidation for a year
        // even on a hard reload and would force a rename to change the
        // artwork. 30 days gives the same crawl-budget benefit -- the point
        // is one stable URL, not a long TTL -- and keeps an escape hatch.
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // --- Canonical host -----------------------------------------------
      // The apex domain is indexed separately from www and ranks far worse
      // (www averages position 6.3, apex 45). Collapse apex -> www in a
      // single hop. Next matches a `has` value anchored (^...$), so
      // "www.medicos-pharma.com" cannot match this rule and cannot loop.
      // http -> https is left to the Amplify edge, which already enforces it;
      // adding an x-forwarded-proto rule here would risk an infinite loop if
      // the platform ever forwards "http" for a TLS-terminated request.
      {
        source: "/:path*",
        has: [{ type: "host", value: "medicos-pharma\\.com" }],
        destination: "https://www.medicos-pharma.com/:path*",
        permanent: true,
      },

      { source: "/product-01", destination: "/products", permanent: true },
      { source: "/product-02", destination: "/products", permanent: true },
      { source: "/product-03", destination: "/products", permanent: true },
      { source: "/product-04", destination: "/products", permanent: true },
      {
        source: "/terms-&-conditions",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/terms-%26-conditions",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      // --- Categories merged away, Dec 2026 ------------------------------
      // Each source below was a live category whose products were moved into
      // the destination. The slug is gone from both src/data/categories.json
      // and src/data/products.json, so without these rules it would 404.
      {
        source: "/products/analgesic-and-anti-inflammatory-drugs",
        destination: "/products/pain-relief-medicines",
        permanent: true,
      },
      {
        source: "/products/pain-relief-gel",
        destination: "/products/pain-relief-medicines",
        permanent: true,
      },
      {
        source: "/products/anti-acne-medicines",
        destination: "/products/skin-care-products",
        permanent: true,
      },
      {
        source: "/products/foam-face-wash",
        destination: "/products/skin-care-products",
        permanent: true,
      },
      {
        source: "/products/anti-fungal-medicine",
        destination: "/products/skin-care-products",
        permanent: true,
      },
      {
        source: "/products/anti-psychotic-medicines",
        destination: "/products/anti-depressants-medicines",
        permanent: true,
      },
      {
        source: "/products/steroids-tablets",
        destination: "/products/steroids-injections",
        permanent: true,
      },
      {
        source: "/products/testosterone-gel",
        destination: "/products/steroids-injections",
        permanent: true,
      },
      {
        source: "/products/minoxidil-topical-solution",
        destination: "/products/hair-loss-medicine",
        permanent: true,
      },
      {
        source: "/products/protein-powders",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      {
        source: "/products/herbal-capsules",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      {
        source: "/products/other-products",
        destination: "/products",
        permanent: true,
      },

      // Category pages that were renamed or merged — old links keep working
      {
        source: "/products/herbal-capsul",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      {
        source: "/products/protein-powder",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      {
        source: "/products/hypertension-medicine",
        destination: "/products/cardiovascular-medicine",
        permanent: true,
      },
      {
        source: "/products/check-shirt",
        destination: "/products/pharmaceutical-capsules",
        permanent: true,
      },
      {
        // other-products was dissolved; its one entry here, the Eca digital
        // grounding system, was not a pharmaceutical product and was deleted.
        // The products index is the only honest destination left.
        source: "/products/variable-auto-transformer",
        destination: "/products",
        permanent: true,
      },

      // --- Category pages renamed in the relaunch -----------------------
      // These slugs 404 but still hold rankings, so redirecting recovers
      // real traffic. Each source was verified absent from
      // src/data/categories.json and each destination verified present.
      {
        source: "/products/herbal-products",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      {
        source: "/products/sports-nutrition",
        destination: "/products/nutraceuticals",
        permanent: true,
      },
      // The /products/nutraceuticals rule that used to sit here HAS BEEN
      // DELETED ON PURPOSE. Nutraceuticals is now a real category holding the
      // former protein-powders and herbal-capsules products. redirects() runs
      // before filesystem routing, so leaving that rule in place would make
      // the new page permanently unreachable. Never reinstate it.
      {
        source: "/products/vitamins-minerals",
        destination: "/products/nutraceuticals",
        permanent: true,
      },

      // --- /resources never shipped -------------------------------------
      // Both URLs are crawled and 404. No internal link points at them --
      // the homepage only has an on-page section with id="resources" -- so
      // these rules absorb external and historical links only.
      // Verified 404 on the live server, and no link to it exists anywhere
      // on the site (checked the rendered HTML of /, /about, /products,
      // /contact, /services, /services/export-services, /privacy-policy,
      // /terms-and-conditions and a category page). Google's continued
      // re-crawling is memory of a dead URL, not a live reference. /about
      // already *is* the company profile, so it is a closer match than
      // /resources, which only redirects on to /products.
      {
        source: "/resources/company-profile",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/resources/product-catalog",
        destination: "/products",
        permanent: true,
      },
      { source: "/resources", destination: "/products", permanent: true },

      // --- Removed product detail pages ---------------------------------
      // Every /products/<category>/<product> URL 404s: the detail pages were
      // dropped in the relaunch without redirects and are the bulk of the
      // wasted crawl budget. One wildcard covers all of them, including URLs
      // Google still remembers that appear in no export. Only
      // app/products/[slug] exists, so no real route is shadowed, and a
      // redirect does not append the unused :product param to the query.
      // REMOVE THIS RULE before deploying rebuilt product detail pages.
      {
        source: "/products/:category/:product",
        destination: "/products/:category",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
