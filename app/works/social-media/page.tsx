import type { Metadata } from "next";
import { headers } from "next/headers";
import WorkDetail from "../WorkDetail";
import { workRecordMap } from "../worksData";

const record = workRecordMap["social-media"];
export async function generateMetadata(): Promise<Metadata> {
  const h = await headers(); const host = h.get("host") ?? "localhost:3000"; const protocol = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https"); const image = `${protocol}://${host}${record.image}`;
  return { title: `${record.title} | 李梓慧的个人打样间`, description: record.description, openGraph: { title: `${record.title} | 李梓慧的个人打样间`, description: record.description, images: [image], type: "website" }, twitter: { card: "summary_large_image", title: `${record.title} | 李梓慧的个人打样间`, description: record.description, images: [image] } };
}
export default function SocialMediaWorkPage() { return <WorkDetail record={record} />; }
