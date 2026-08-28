import type { Metadata } from "next";
import ExperienceDetail from "../ExperienceDetail";
import { experienceRecords } from "../experienceData";

const record = experienceRecords["black-ant"];
export const metadata: Metadata = {
  title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary,
  openGraph: { title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [], type: "website" },
  twitter: { card: "summary", title: `${record.company}实习 | 李梓慧的个人打样间`, description: record.summary, images: [] },
};
export default function BlackAntExperiencePage() { return <ExperienceDetail record={record} />; }

