export type ExperienceRecord = {
  slug: string;
  number: string;
  company: string;
  legalName?: string;
  english: string;
  role: string;
  date: string;
  location: string;
  summary: string;
  theme: "xiantu" | "migu" | "black-ant";
  patternLabel: string;
  stats: { value: string; label: string }[];
  highlights: { title: string; text: string }[];
};

export const experienceRecords: Record<string, ExperienceRecord> = {
  "xiantu-ai": {
    slug: "xiantu-ai",
    number: "01",
    company: "炫图 AI",
    legalName: "上海楚进创越信息科技有限公司",
    english: "XIANTU AI",
    role: "产品运营实习生",
    date: "2026.01—2026.04",
    location: "上海",
    summary: "围绕 AI 修图产品，把用户的高频需求转化为选题、教程和可复用的内容模板，再用数据与评论完成下一轮迭代。",
    theme: "xiantu",
    patternLabel: "DOTS / CONTENT GROWTH",
    stats: [
      { value: "360w+", label: "累计全网曝光" },
      { value: "11w+", label: "累计点赞" },
      { value: "3.2w+", label: "累计收藏" },
    ],
    highlights: [
      { title: "爆款内容全流程", text: "独立完成 P 图教学视频的脚本、录屏、剪辑与发布，围绕美妆、美手等高频场景提炼“一键出片、低门槛修图”的核心需求，产出多条分级爆款内容；单条最高获赞 9.4w+、收藏 2.6w+。" },
      { title: "竞品与用户选题", text: "对标醒图、豆包等产品拆解热门选题逻辑，通过数据对比识别美妆与氛围感修图等刚需场景，并完成节日节点调研，为后续选题方向提供依据。" },
      { title: "数据复盘与反馈闭环", text: "持续跟踪互动数据和用户评论，归纳“教程步骤简化、效果可视化”等高频需求，迭代出“三步教学、场景化示范”的内容模板。" },
    ],
  },
  migu: {
    slug: "migu",
    number: "02",
    company: "咪咕视讯",
    english: "MIGU VIDEO",
    role: "产品运营实习生",
    date: "2026.05—2026.08",
    location: "上海",
    summary: "参与世界杯车载、音箱与智能屏运营，在赛事内容、渠道上线、整合营销和数据周报之间推进完整运营链路。",
    theme: "migu",
    patternLabel: "CHECKS / EVENT OPERATIONS",
    stats: [
      { value: "111.6万", label: "赛事期新增用户" },
      { value: "+72%", label: "较赛前增长" },
      { value: "17家", label: "车企与头部客户覆盖" },
    ],
    highlights: [
      { title: "世界杯赛事运营", text: "负责赛前及赛中直播与视频的日常拨测、异常反馈与修复回归，协助项目实现零重大故障、零重要投诉。" },
      { title: "内容与渠道协同", text: "结合车机大屏场景筛选、分级和配置赛事内容，跟进海报、壁纸、应用商店及桌面卡片的设计审核、车企同步、上线返图与露出检查。" },
      { title: "整合营销推进", text: "围绕倒计时、球队球员和赛事历史策划预热主题，支持覆盖 14 家车企与 3 家头部音箱客户的项目，并参与车企及政企宣发文案产出。" },
      { title: "数据分析与复盘", text: "使用 Excel 数据透视表完成电视端与车载业务周报、月报，分析用户增长、活跃、播放、收入和内容表现，并输出原因判断与下周期计划。" },
    ],
  },
  "black-ant": {
    slug: "black-ant",
    number: "03",
    company: "宁波黑蚁设计",
    english: "BLACK ANT DESIGN",
    role: "工业设计师实习生",
    date: "2024.01—2024.03",
    location: "宁波",
    summary: "从用户访谈和行为观察出发，把需求洞察转化为产品方向，并尝试用 AIGC 加速早期方案探索与迭代。",
    theme: "black-ant",
    patternLabel: "STARS / USER INSIGHT",
    stats: [
      { value: "+35%", label: "方案用户认可度" },
      { value: "AIGC", label: "辅助方案迭代" },
      { value: "2条", label: "核心实践链路" },
    ],
    highlights: [
      { title: "用户调研与需求洞察", text: "通过用户访谈与行为分析，提炼“年轻群体便捷轻松的使用方式”这一核心需求，并据此调整产品设计方向，最终方案的用户认可度提升 35%。" },
      { title: "AIGC 辅助产品设计", text: "在茶盏系列设计中使用 AIGC 图片生成工具探索和迭代早期方案，将“操作轻量化、视觉记忆点”融入细节，同时兼顾不同场景下的使用体验。" },
      { title: "能力迁移", text: "把设计项目中的访谈、需求提炼与方案验证方法沉淀为可迁移能力，为之后的 AI 产品用户反馈收集、内容选题与产品运营工作提供基础。" },
    ],
  },
};

