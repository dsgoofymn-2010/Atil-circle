import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const facadeFilename = "Atil Circle Café Facade.png";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "https://atilcircle.example").replace(/\/+$/, "");
  const ogImage = `${siteUrl}/assets/originals/${encodeURIComponent(facadeFilename)}`;
  const buildDate = new Date().toISOString().slice(0, 10);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${siteUrl}/#cafe`,
    name: "ATIL CIRCLE",
    description:
      "ATIL CIRCLE is a café and dining destination in Sholinganallur, Chennai, for coffee, food, desserts and smoothies.",
    url: `${siteUrl}/`,
    image: ogImage,
    servesCuisine: ["Coffee", "Desserts", "Smoothies"],
    hasMenu: `${siteUrl}/#menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1-4, Kumarasamy Nagar Main Road, Sholinganallur",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600119",
      addressCountry: "IN",
    },
    telephone: "+91 75488 01276",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "22:00",
      },
    ],
    sameAs: ["https://www.instagram.com/atilcircle/"],
  }).replace(/</g, "\\u003c");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  return {
    base: "/",
    plugins: [
      react(),
      {
        name: "atil-circle-seo-and-headers",
        transformIndexHtml(html) {
          return html
            .replaceAll("__SITE_URL__", siteUrl)
            .replaceAll("__OG_IMAGE__", ogImage)
            .replaceAll("__JSON_LD__", jsonLd);
        },
        generateBundle() {
          this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
          this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
        },
        configureServer(server) {
          server.middlewares.use((request, response, next) => {
            if (request.url?.startsWith("/assets/originals/")) {
              response.setHeader(
                "Cache-Control",
                "public, max-age=31536000, immutable",
              );
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((request, response, next) => {
            if (request.url?.startsWith("/assets/originals/")) {
              response.setHeader(
                "Cache-Control",
                "public, max-age=31536000, immutable",
              );
            }
            next();
          });
        },
      },
    ],
    server: {
      port: 5173,
    },
    preview: {
      port: 4173,
    },
    build: {
      target: "es2022",
    },
  };
});
