import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "webcodestudio.fr",
          },
        ],
        destination: "https://www.webcodestudio.fr/:path*",
        permanent: true,
      },
      // The local landing page was consolidated under a single URL targeting
      // "création site internet Montbéliard" (its strongest query).
      {
        source: "/creation-site-web-montbeliard",
        destination: "/creation-site-internet-montbeliard",
        permanent: true,
      },
      {
        source: "/en/creation-site-web-montbeliard",
        destination: "/en/creation-site-internet-montbeliard",
        permanent: true,
      },
      // Repère (accessibility-audit service) was discontinued. Send its old
      // URLs to the services hub.
      {
        source: "/repere-audit",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/en/repere-audit",
        destination: "/en/services",
        permanent: true,
      },
    ];
  },
  // Baseline security headers (HSTS is already set by Vercel). No CSP yet:
  // framer-motion and Next inline scripts would need nonces first.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  turbopack: {
    root: projectRoot,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
