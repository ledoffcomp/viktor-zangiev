import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://viktorzangiev.com";
  const lastModified = new Date();

  const paths = ["", "/en", "/ja", "/press-kit", "/en/press-kit", "/ja/press-kit"];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "" || path === "/en" || path === "/ja" ? 1 : 0.7,
  }));
}
