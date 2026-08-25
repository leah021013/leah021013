export type WorkRecord = {
  slug: string;
  number: string;
  title: string;
  english: string;
  note: string;
  description: string;
  image: string;
  theme: "portfolio" | "social" | "vibe";
};

export const workRecords: WorkRecord[] = [
  {
    slug: "portfolio",
    number: "01",
    title: "本科作品集",
    english: "UNDERGRADUATE PORTFOLIO",
    note: "工业设计项目与研究",
    description: "本科阶段的工业设计作品、用户研究与产品方案记录。",
    image: "/images/works/portfolio-embroidery.png",
    theme: "portfolio",
  },
  {
    slug: "social-media",
    number: "02",
    title: "社媒运营账号",
    english: "SOCIAL MEDIA OPERATIONS",
    note: "抖音 / 小红书内容增长",
    description: "围绕炫图 AI 产品展开的内容策划、账号运营与数据复盘。",
    image: "/images/works/social-embroidery.png",
    theme: "social",
  },
  {
    slug: "vibe-coding",
    number: "03",
    title: "Vibe Coding 网站实验",
    english: "VIBE CODING LAB",
    note: "从需求梳理到网站上线",
    description: "以这个个人网站为载体，记录我如何与 AI 协作完成产品构思、迭代和上线。",
    image: "/images/works/vibe-coding-embroidery.png",
    theme: "vibe",
  },
];

export const workRecordMap = Object.fromEntries(workRecords.map((record) => [record.slug, record])) as Record<string, WorkRecord>;
