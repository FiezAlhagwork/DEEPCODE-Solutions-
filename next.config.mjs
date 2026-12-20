import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const isDev = process.env.NODE_ENV === "development";

// The Clerk instance's own domain, which serves its SDK and API. The
// publishable key is that domain in base64 (`pk_live_<domain>$`), so the
// policy follows whichever key the environment has, dev or production.
const clerkOrigin = () => {
  const encoded = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.split("_")[2];
  if (!encoded) return "";
  const domain = Buffer.from(encoded, "base64").toString("utf8").replace(/\$$/, "");
  return `https://${domain}`;
};

const apiOrigin = () => {
  const url = process.env.NEXT_PUBLIC_API_URL;
  return url && URL.canParse(url) ? new URL(url).origin : "";
};

// Bot protection: Cloudflare Turnstile, and Clerk's own service for it.
const TURNSTILE = "https://challenges.cloudflare.com";
const CLERK_PROTECT = "https://*.protect.clerk.com";

// Cloudflare Web Analytics: Cloudflare adds this script to the pages itself.
const CLOUDFLARE_ANALYTICS = "https://static.cloudflareinsights.com";

// What a page may load, and from where. `'unsafe-inline'` stays in
// `script-src` because the alternative is a per-request nonce, which rules out
// static rendering — so this blocks scripts from other origins, not inline
// ones. Escaping on output (React) is what stops those.
const contentSecurityPolicy = () => {
  const directives = {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      // React's dev build needs eval for its debugging features.
      isDev && "'unsafe-eval'",
      clerkOrigin(),
      TURNSTILE,
      CLERK_PROTECT,
      CLOUDFLARE_ANALYTICS,
    ],
    "connect-src": [
      "'self'",
      isDev && "ws:",
      apiOrigin(),
      clerkOrigin(),
      "https://clerk-telemetry.com",
      "https://*.clerk-telemetry.com",
      `${CLERK_PROTECT}:*`,
    ],
    "img-src": [
      "'self'",
      "data:",
      "blob:",
      "https://res.cloudinary.com",
      "https://img.clerk.com",
    ],
    "style-src": ["'self'", "'unsafe-inline'"],
    "font-src": ["'self'"],
    "frame-src": [TURNSTILE, CLERK_PROTECT],
    "worker-src": ["'self'", "blob:"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'self'"],
  };

  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.filter(Boolean).join(" ")}`)
    .join("; ");
};

const securityHeaders = () => [
  { key: "Content-Security-Policy", value: contentSecurityPolicy() },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // For browsers that predate `frame-ancestors`.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Browsers ignore it over plain http, so it does nothing on localhost.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // No `images.remotePatterns`, on purpose: the optimizer (`/_next/image`) is
  // public and decodes whatever it is pointed at, so it only gets our own
  // files. Cloudinary images use `lib/CloudinaryLoader.ts` and Clerk avatars
  // are `unoptimized`; both go straight to the browser.
  headers: async () => [{ source: "/(.*)", headers: securityHeaders() }],
};

export default withNextIntl(nextConfig);
