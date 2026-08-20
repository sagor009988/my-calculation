import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://calculate.app";

  const routes = [
    "",
    "/bd",
    "/bd/salary-calculator",
    "/bd/tax-calculator",
    "/bd/loan-calculator",
    "/bd/emi-calculator",
    "/savings-calculator",
    "/investment-calculator",
    "/tools",
    "/about",
    "/how-it-works",
    "/disclaimer",
    "/privacy",
    "/terms",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route.startsWith("/bd") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/bd/") ? 0.9 : 0.7,
  }));
}
