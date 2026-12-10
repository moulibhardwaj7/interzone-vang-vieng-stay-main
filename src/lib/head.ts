export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Interzone Vangvieng Resort` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Interzone Vangvieng Resort` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
