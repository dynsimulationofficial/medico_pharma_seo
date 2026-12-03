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
      // Category pages that were renamed or merged — old links keep working
      {
        source: "/products/herbal-capsul",
        destination: "/products/herbal-capsules",
        permanent: true,
      },
      {
        source: "/products/protein-powder",
        destination: "/products/protein-powders",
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
        source: "/products/variable-auto-transformer",
        destination: "/products/other-products",
        permanent: true,
      },

      // --- Category pages renamed in the relaunch -----------------------
      // These slugs 404 but still hold rankings, so redirecting recovers
      // real traffic. Each source was verified absent from
      // src/data/categories.json and each destination verified present.
      {
        source: "/products/herbal-products",
        destination: "/products/herbal-capsules",
        permanent: true,
      },
      {
        source: "/products/sports-nutrition",
        destination: "/products/protein-powders",
        permanent: true,
      },
      // NOTE: the two below have no direct replacement. protein-powders is
      // the closest live nutrition category. Change these destinations if a
      // better-matching category is added later.
      {
        source: "/products/nutraceuticals",
        destination: "/products/protein-powders",
        permanent: true,
      },
      {
        source: "/products/vitamins-minerals",
        destination: "/products/protein-powders",
        permanent: true,
      },

      // --- /resources never shipped -------------------------------------
      // Both URLs are crawled and 404. No internal link points at them --
      // the homepage only has an on-page section with id="resources" -- so
      // these rules absorb external and historical links only.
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
