import type { Metadata } from "next";
import "@fontsource/noto-serif-sc/chinese-simplified-400.css";
import "./globals.css";

const title = "李梓慧的个人打样间";
const description = "个人作品集，用内容、数据与 AI 把洞察变成可验证的体验。";

export const metadata: Metadata = {
  metadataBase: new URL("https://leah021013.github.io/leah021013/"),
  title,
  description,
  openGraph: { title, description, images: ["/og.webp"], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/og.webp"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <html lang="zh-CN">
      <head>{basePath ? <base href={`${basePath}/`} /> : null}</head>
      <body>{children}</body>
    </html>
  );
}
