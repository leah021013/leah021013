import type { Metadata } from "next";
import { workRecords } from "./worksData";

export const metadata: Metadata = {
  title: "作品 | 李梓慧的个人打样间",
  description: "李梓慧的本科作品集、社媒运营账号与 Vibe Coding 网站实验。",
  openGraph: { title: "作品 | 李梓慧的个人打样间", description: "三组作品，展示设计基础、内容运营与 AI 协作落地能力。", images: [], type: "website" },
  twitter: { card: "summary", title: "作品 | 李梓慧的个人打样间", description: "三组作品，展示设计基础、内容运营与 AI 协作落地能力。", images: [] },
};

export default function WorksPage() {
  return (
    <main className="profile-page works-page">
      <section className="works-first-screen">
        <header className="profile-header">
          <a className="profile-brand" href="/" aria-label="返回首页"><span>LZH / SAMPLE ROOM</span><strong>李梓慧的个人打样间</strong></a>
          <nav className="profile-nav" aria-label="网站主导航">
            <a href="/about">个人简介</a><a href="/experience">经历</a><a className="is-active" href="/works" aria-current="page">作品</a><a href="/skills-hobbies">能力&amp;爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭作品页面并返回首页">×</a>
        </header>

        <div className="works-heading">
          <p>03 / SELECTED WORKS</p>
          <h1>我的作品展示</h1>
          <span>设计、内容与 AI，是我持续打样的三种方法。</span>
        </div>

        <section className="works-card-stage" aria-label="三组作品入口">
          {workRecords.map((record) => (
            <a className={`works-embroidered-card works-card-${record.theme}`} href={`/works/${record.slug}`} key={record.slug}>
              <span className="works-card-index">NO.{record.number}</span>
              <figure><img src={record.image} alt={`${record.title}猫咪刺绣插画`} /></figure>
              <div><small>{record.english}</small><h2>{record.title}</h2><p>{record.note}</p></div>
              <span className="works-card-action">点击展开 ↗</span>
            </a>
          ))}
        </section>
        <p className="works-hover-note">HOVER TO LIFT THE SAMPLE · 鼠标掠过卡片，查看作品入口</p>
      </section>
    </main>
  );
}
