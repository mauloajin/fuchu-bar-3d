import "./google-name.css";
import "./globals.css";

const siteUrl = "https://fuchu-bar-3d.vercel.app";

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title: "府中BAR 3D｜中河原駅近くのバー",
  description:
    "府中市住吉町、中河原駅近くの「府中BAR 3D」公式案内。住所、電話番号、営業時間、アクセス、Instagramをご案内します。",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: {
    google: "ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM",
  },
  openGraph: {
    title: "府中BAR 3D｜中河原駅近くのバー",
    description: "2026年6月に府中市住吉町でオープンした、中河原駅近くのバー。",
    url: siteUrl,
    siteName: "府中BAR 3D",
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary", title: "府中BAR 3D｜中河原駅近くのバー" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"府中BAR 3D", openGraph:{...originalMetadata.openGraph,title:"府中BAR 3D"},twitter:{...originalMetadata.twitter,title:"府中BAR 3D"}};
