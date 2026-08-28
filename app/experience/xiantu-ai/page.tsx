import type { Metadata } from "next";
import ExperienceDetail from "../ExperienceDetail";
import { experienceRecords } from "../experienceData";

const record = experienceRecords["xiantu-ai"];
export const metadata: Metadata = {
  title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary,
  openGraph: { title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [], type: "website" },
  twitter: { card: "summary", title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [] },
};
export default function XiantuExperiencePage() { return <ExperienceDetail record={record} />; }

