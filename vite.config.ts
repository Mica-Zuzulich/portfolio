import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { profile } from "./src/data/profile";

const escapeAttr = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** Inyecta title, description, Open Graph y Twitter Cards en index.html a partir de profile.ts. */
function seoMeta(siteUrl: string): Plugin {
  const url = siteUrl.replace(/\/$/, "");
  const title = `${profile.name} · ${profile.role}`;
  const description = profile.tagline;
  const image = `${url}/og-image.png`;
  const imageAlt = `${profile.name} — ${profile.role}`;

  const meta = (attr: "name" | "property", key: string, value: string) =>
    `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`;

  const tags = [
    `<title>${escapeAttr(title)}</title>`,
    meta("name", "description", description),
    `<link rel="canonical" href="${url}/" />`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", profile.name),
    meta("property", "og:locale", "es_AR"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:url", `${url}/`),
    meta("property", "og:image", image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:image", image),
    meta("name", "twitter:image:alt", imageAlt),
  ].join("\n    ");

  return {
    name: "seo-meta",
    transformIndexHtml: (html) => html.replace("<!-- SEO -->", tags),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), seoMeta(env.VITE_SITE_URL || profile.siteUrl)],
    base: "/",
  };
});
