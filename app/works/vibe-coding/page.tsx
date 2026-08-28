import type { Metadata } from "next";
import WorkDetail from "../WorkDetail";
import { workRecordMap } from "../worksData";

const record = workRecordMap["vibe-coding"];

export const metadata: Metadata = {
  title: record.title + " | 李梓慧的个人打样间",
  description: record.description,
  openGraph: {
    title: record.title + " | 李梓慧的个人打样间",
    description: record.description,
    images: [record.image],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: record.title + " | 李梓慧的个人打样间",
    description: record.description,
    images: [record.image],
  },
};

export default function VibeCodingWorkPage() {
  return <WorkDetail record={record} />;
}


