"use client";

import { useState } from "react";

const stages = [
  {
    number: "01",
    title: "需求拆解",
    english: "DEFINE",
    text: "围绕产品运营求职目标，把传统简历拆成个人简介、经历、作品、能力与爱好四条浏览路径，并先确定 HR 最需要看到的信息顺序。",
    proof: ["岗位目标", "内容优先级", "页面结构"],
  },
  {
    number: "02",
    title: "视觉翻译",
    english: "DESIGN",
    text: "从文件夹与缝纫两个灵感出发，逐步统一为莫兰迪布样、锯齿裁边、打样间和手账本，让视觉概念服务于个人叙事。",
    proof: ["情绪板", "视觉语言", "信息层级"],
  },
  {
    number: "03",
    title: "交互打样",
    english: "BUILD",
    text: "把想法转成可操作的页面：卡牌展开、照片滑动、视频弹窗默认静音、详情跳转与固定导航，都先做出可用版本再判断。",
    proof: ["可交互原型", "响应式页面", "真实内容"],
  },
  {
    number: "04",
    title: "反馈迭代",
    english: "ITERATE",
    text: "根据每一次真实浏览截图，持续调整比例、字号、层级、文案与内容顺序；不是一次生成结束，而是反复提出反馈、验收并上线。",
    proof: ["问题识别", "反馈表达", "上线验收"],
  },
];

export default function VibeCodingShowcase() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];

  return (
    <section className="vibe-showcase" aria-label="Vibe Coding 网站共创实验记录">
      <div className="vibe-product-proof">
        <div className="vibe-browser-mock" aria-label="个人网站首页缩略示意">
          <div className="vibe-browser-bar"><span /><span /><span /><b>lizihui-sample-room</b></div>
          <div className="vibe-browser-canvas">
            <div className="vibe-browser-rail"><small>LZH / SAMPLE ROOM</small><strong>李梓慧的<br />个人打样间</strong><i /><p>产品运营求职作品</p></div>
            <div className="vibe-browser-fabrics">
              <span className="vibe-fabric vibe-fabric-a">经历</span>
              <span className="vibe-fabric vibe-fabric-b">作品</span>
              <span className="vibe-fabric vibe-fabric-c">个人简介</span>
              <span className="vibe-fabric vibe-fabric-d">能力&amp;爱好</span>
            </div>
          </div>
        </div>

        <div className="vibe-live-line">
          <div><small>LIVE PRODUCT / 2026</small><strong>这不是概念稿，而是正在被持续修改的真实网站。</strong></div>
          <a href="/" target="_blank" rel="noreferrer">打开网站首页 ↗</a>
        </div>

        <blockquote>“Vibe Coding 对我来说，不只是让 AI 写代码，而是定义问题、做出判断、表达反馈，并对最终结果负责。”</blockquote>
      </div>

      <div className="vibe-process-board">
        <div className="vibe-process-heading"><p>HOW I BUILD WITH AI</p><span>点击阶段，查看我的共创过程</span></div>
        <div className="vibe-stage-tabs" role="tablist" aria-label="网站制作阶段">
          {stages.map((item, index) => (
            <button key={item.number} type="button" role="tab" aria-selected={activeStage === index} className={activeStage === index ? "is-active" : ""} onClick={() => setActiveStage(index)}>
              <b>{item.number}</b><span>{item.title}</span>
            </button>
          ))}
        </div>

        <article className="vibe-stage-detail" key={stage.number}>
          <div><small>{stage.number} / {stage.english}</small><h2>{stage.title}</h2></div>
          <p>{stage.text}</p>
          <div>{stage.proof.map((item) => <span key={item}>{item}</span>)}</div>
        </article>

        <div className="vibe-role-split">
          <div><small>MY ROLE</small><strong>提出目标 · 组织内容<br />做设计判断 · 验收结果</strong></div>
          <span>×</span>
          <div><small>AI ROLE</small><strong>快速实现 · 技术协助<br />生成原型 · 响应修改</strong></div>
        </div>
      </div>

      <div className="vibe-evidence-strip">
        <div><b>01</b><strong>个真实上线网站</strong></div>
        <div><b>10+</b><strong>个内容页面</strong></div>
        <div><b>04</b><strong>个核心模块</strong></div>
        <div><b>∞</b><strong>持续迭代中</strong></div>
      </div>
    </section>
  );
}
