import type { MetadataRoute } from "next";

const base = "https://canbecaccounting.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/about", "/book", "/book/manage", "/booking-policy", "/contact"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
