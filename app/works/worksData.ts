export type WorkRecord = {
  slug: string;
  number: string;
  title: string;
  english: string;
  note: string;
  description: string;
  image: string;
  gallery?: string[];
  theme: "portfolio" | "social" | "vibe";
};

export const workRecords: WorkRecord[] = [
  {
    slug: "portfolio",
    number: "01",
    title: "UI&工业设计作品集",
    english: "UI & INDUSTRIAL DESIGN PORTFOLIO",
    note: "UI / 工业设计项目与研究",
    description: "UI、工业设计、用户研究与品牌视觉项目合集。",
    image: "/images/works/portfolio-embroidery.webp",
    gallery: [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,34,35].map((number) => `/images/works/portfolio/${number}.jpg`),
    theme: "portfolio",
  },
  {
    slug: "social-media",
    number: "02",
    title: "社媒运营账号",
    english: "SOCIAL MEDIA OPERATIONS",
    note: "抖音 / 小红书内容增长",
    description: "围绕炫图 AI 产品展开的内容策划、账号运营与数据复盘。",
    image: "/images/works/social-embroidery.webp",
    theme: "social",
  },
  {
    slug: "vibe-coding",
    number: "03",
    title: "Vibe Coding 网站实验",
    english: "VIBE CODING LAB",
    note: "从需求梳理到网站上线",
    description: "以这个个人网站为载体，记录我如何与 AI 协作完成产品构思、迭代和上线。",
    image: "/images/works/vibe-coding-embroidery.webp",
    theme: "vibe",
  },
];

export const workRecordMap = Object.fromEntries(workRecords.map((record) => [record.slug, record])) as Record<string, WorkRecord>;
