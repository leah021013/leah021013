import type { Metadata } from "next";
import ExperienceDetail from "../ExperienceDetail";
import { experienceRecords } from "../experienceData";

const record = experienceRecords.migu;
export const metadata: Metadata = {
  title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary,
  openGraph: { title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [], type: "website" },
  twitter: { card: "summary", title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [] },
};
export default function MiguExperiencePage() { return <ExperienceDetail record={record} />; }

