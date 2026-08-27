"use client";

import { useEffect, useState, type CSSProperties } from "react";

const abilities = [
  { number: "01", title: "用户洞察", english: "USER INSIGHT", text: "从使用场景、反馈和数据里识别真实问题，把模糊感受整理成可行动的需求。", tools: ["问卷、访谈", "用户画像绘制", "用户旅程图绘制"], tag: "看见问题" },
  { number: "02", title: "设计能力", english: "DESIGN SKILLS", text: "熟练使用各类设计工具和 AIGC 辅助设计工具。", tools: ["PS", "Figma", "墨刀", "Illustrator", "Image2", "Figma Make"], tag: "推动落地" },
  { number: "03", title: "内容策划", english: "CONTENT STRATEGY", text: "把复杂的 AI 产品能力转译成用户愿意看、看得懂，也愿意分享的内容。", tools: ["文案撰写", "视频剪辑"], tag: "建立认知" },
  { number: "04", title: "数据复盘", english: "DATA REVIEW", text: "关注曝光、互动、转化与增长，用数据判断原因，并为下一轮行动提供依据。", tools: ["数据透视表", "VLOOKUP"], tag: "验证结果" },
  { number: "05", title: "协同推进", english: "COLLABORATION", text: "在产品、设计、内容与业务之间对齐信息，拆清节点，把想法推进到上线。", tools: [], tag: "连接团队" },
  { number: "06", title: "AI & Vibe Coding", english: "BUILD WITH AI", text: "将需求变成页面、交互和可访问的网站，在与 AI 共创中快速试错、持续迭代。", tools: [], tag: "快速打样" },
];

const cardPositions = [
  { left: "0%", top: "22%", rotate: "-7deg" }, { left: "16.2%", top: "15%", rotate: "-4deg" },
  { left: "32.4%", top: "10%", rotate: "-1.5deg" }, { left: "48.6%", top: "10%", rotate: "1.5deg" },
  { left: "64.8%", top: "15%", rotate: "4deg" }, { left: "81%", top: "22%", rotate: "7deg" },
];

export default function SkillsHobbiesPage() {
  const [activeTab, setActiveTab] = useState<"skills" | "hobbies">("skills");
  const [spread, setSpread] = useState(false);

  useEffect(() => {
    if (activeTab !== "skills") return;
    setSpread(false);
    const timer = window.setTimeout(() => setSpread(true), 90);
    return () => window.clearTimeout(timer);
  }, [activeTab]);

  return (
    <main className="profile-page skills-hobbies-page">
      <section className="skills-hobbies-screen">
        <header className="profile-header">
          <a className="profile-brand" href="/" aria-label="返回首页"><span>LZH / SAMPLE ROOM</span><strong>李梓慧的个人打样间</strong></a>
          <nav className="profile-nav" aria-label="网站主导航">
            <a href="/about">个人简介</a><a href="/experience">经历</a><a href="/works">作品</a><a className="is-active" href="/skills-hobbies" aria-current="page">能力&amp;爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭能力与爱好页面并返回首页">×</a>
        </header>

        <div className="skills-hobbies-heading">
          <p>04 / SKILLS &amp; HOBBIES</p>
          <h1>{activeTab === "skills" ? "我的能力卡牌" : "我的缝纫抽屉"}</h1>
          <span>{activeTab === "skills" ? "从实践里长出来的方法，也在每一次打样中继续更新。" : "针脚、布料与反复修改，构成工作之外的另一种练习。"}</span>
        </div>

        <div className="skills-hobbies-switch" role="tablist" aria-label="选择能力或爱好">
          <button role="tab" aria-selected={activeTab === "skills"} className={activeTab === "skills" ? "is-active" : ""} onClick={() => setActiveTab("skills")}><span>01</span>能力</button>
          <button role="tab" aria-selected={activeTab === "hobbies"} className={activeTab === "hobbies" ? "is-active" : ""} onClick={() => setActiveTab("hobbies")}><span>02</span>爱好</button>
        </div>

        {activeTab === "skills" ? (
          <section className={`ability-deck ${spread ? "is-spread" : ""}`} aria-label="能力卡牌">
            {abilities.map((ability, index) => {
              const style = { "--card-left": cardPositions[index].left, "--card-top": cardPositions[index].top, "--card-rotate": cardPositions[index].rotate, "--card-delay": `${index * 70}ms` } as CSSProperties;
              return (
                <article className={`ability-card ability-card-${index + 1}`} style={style} key={ability.number}>
                  <span className="ability-stitch" aria-hidden="true" />
                  <div className="ability-card-meta"><b>{ability.number}</b><small>{ability.english}</small></div>
                  <h2>{ability.title}</h2>
                  <p>{ability.text}</p>
                  {ability.tools.length > 0 && <div className="ability-tools" aria-label={`${ability.title}工具与方法`}>{ability.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>}
                  <strong>{ability.tag} ↗</strong>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="hobby-board" aria-label="缝纫爱好与手工作品">
            <span className="hobby-book-spine" aria-hidden="true" />
            <figure className="hobby-photo hobby-photo-main"><img src="/images/sewing/bow-and-scrunchies.jpg" alt="蝴蝶结与发圈手工作品" /><figcaption>DETAIL SAMPLE / 02 <span>从布料搭配到成品细节，都由我亲手完成。</span></figcaption></figure>
            <article className="hobby-note hobby-note-intro"><p>OFF DUTY / SEWING</p><h2>一针一线，也是我的工作方式。</h2><span>从选布、量尺寸、打版，到缝合和返工，我享受把脑海里的想法慢慢变成一件真正能用的小东西。</span><div><b>耐心与细节</b><b>执行与落地</b><b>复盘与迭代</b></div></article>
            <figure className="hobby-photo hobby-photo-process"><img src="/images/sewing/scrunchie-process-2.jpg" alt="格纹蕾丝发圈的制作过程" /><figcaption>PROCESS SAMPLE / 01</figcaption></figure>
            <figure className="hobby-photo hobby-photo-bow"><img src="/images/sewing/sewing-collection.jpg" alt="李梓慧制作的发圈、化妆包和布艺手工作品合集" /><figcaption>MY HANDMADE COLLECTION</figcaption></figure>
            <article className="hobby-note hobby-note-traits"><div><small>01 / PATIENCE</small><h3>耐心与细节</h3><p>针脚不会替人说谎。把每一个边角处理好，是对结果最直接的负责。</p></div><div><small>02 / EXECUTION</small><h3>执行与落地</h3><p>习惯把想法拆成清晰步骤，边做边验证，让计划最终成为可用、可交付的结果。</p></div><div><small>03 / ITERATION</small><h3>复盘与迭代</h3><p>遇到偏差会及时回看原因、调整方案；不回避返工，用下一版回应真实问题。</p></div></article>
          </section>
        )}
      </section>
    </main>
  );
}
