import type { Metadata } from "next";

const internships = [
  {
    slug: "xiantu-ai",
    number: "01",
    company: "炫图 AI",
    english: "XIANTU AI",
    role: "产品运营实习生",
    date: "2026.01—2026.04",
    focus: "内容增长 · 用户洞察",
    className: "experience-sample-xiantu",
  },
  {
    slug: "migu",
    number: "02",
    company: "咪咕视讯",
    english: "MIGU VIDEO",
    role: "产品运营实习生",
    date: "2026.05—2026.08",
    focus: "赛事运营 · 数据分析",
    className: "experience-sample-migu",
  },
  {
    slug: "black-ant",
    number: "03",
    company: "宁波黑蚁设计",
    english: "BLACK ANT DESIGN",
    role: "工业设计师实习生",
    date: "2024.01—2024.03",
    focus: "用户调研 · AIGC 设计",
    className: "experience-sample-black-ant",
  },
];

export const metadata: Metadata = {
  title: "经历 | 李梓慧的个人打样间",
  description: "李梓慧在咪咕视讯、炫图 AI 与宁波黑蚁设计的实习经历。",
  openGraph: { title: "经历 | 李梓慧的个人打样间", description: "三段实习，三块仍在生长的能力布样。", images: [], type: "website" },
  twitter: { card: "summary", title: "经历 | 李梓慧的个人打样间", description: "三段实习，三块仍在生长的能力布样。", images: [] },
};

export default function ExperiencePage() {
  return (
    <main className="profile-page experience-page">
      <section className="experience-first-screen">
        <header className="profile-header">
          <a className="profile-brand" href="/" aria-label="返回首页">
            <span>LZH / SAMPLE ROOM</span>
            <strong>李梓慧的个人打样间</strong>
          </a>
          <nav className="profile-nav" aria-label="网站主导航">
            <a href="/about">个人简介</a>
            <a className="is-active" href="/experience" aria-current="page">经历</a>
            <a href="/#works-preview">作品</a>
            <a href="/#off-duty-preview">爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭经历页面并返回首页">×</a>
        </header>

        <div className="experience-heading">
          <p>02 / EXPERIENCE SAMPLES</p>
          <h1>我的实习布样</h1>
          <span>三段不同的实践，留下三种关于用户、内容与产品的触感。</span>
        </div>

        <section className="experience-sample-stage" aria-label="三段实习经历">
          {internships.map((internship) => (
            <a
              className={`experience-sample-card ${internship.className}`}
              href={`/experience/${internship.slug}`}
              key={internship.slug}
              aria-label={`查看${internship.company}实习详情`}
            >
              <span className="experience-sample-pattern" aria-hidden="true" />
              <span className="experience-sample-number">NO.{internship.number}</span>
              <span className="experience-sample-copy">
                <small>{internship.english}</small>
                <strong>{internship.company}</strong>
                <i />
                <b>{internship.role}</b>
                <em>{internship.focus}</em>
              </span>
              <span className="experience-sample-date">{internship.date}</span>
              <span className="experience-sample-action">点击展开 ↗</span>
            </a>
          ))}
        </section>

        <p className="experience-hover-note">HOVER TO REVEAL THE PATTERN · 鼠标掠过布样，查看它的纹理</p>
      </section>
    </main>
  );
}
