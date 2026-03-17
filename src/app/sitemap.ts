import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ikram.dev"
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/#about`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/#skills`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/#experience`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/#projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/#references`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ]
}
