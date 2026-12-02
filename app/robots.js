export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://fuchu-bar-3d.vercel.app/sitemap.xml",
  };
}
