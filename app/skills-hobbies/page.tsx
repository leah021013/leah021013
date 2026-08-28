import type { Metadata } from "next";
import SkillsHobbiesPage from "./SkillsHobbiesPage";

export const metadata: Metadata = {
  title: "能力与爱好 | 李梓慧的个人打样间",
  description: "从产品运营能力卡牌到缝纫手作，了解李梓慧的专业方法、耐心、审美与动手能力。",
  openGraph: { title: "能力与爱好 | 李梓慧的个人打样间", description: "专业能力与生活兴趣，共同组成一套持续打样的方法。", images: [], type: "website" },
  twitter: { card: "summary", title: "能力与爱好 | 李梓慧的个人打样间", description: "专业能力与生活兴趣，共同组成一套持续打样的方法。", images: [] },
};

export default function Page() {
  return <SkillsHobbiesPage />;
}

