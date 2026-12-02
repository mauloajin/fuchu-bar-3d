export const dynamic = "force-static";
export default function sitemap() {
  return [
    {
      url: "https://fuchu-bar-3d.vercel.app/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
