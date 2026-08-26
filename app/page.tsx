const swatches = [
  { id: "profile-preview", number: "01", title: "个人简介", english: "ABOUT ME", note: "认识我，以及我如何理解产品、内容与用户。", preview: "产品运营方向，工业设计背景。这里会放个人信息、能力关键词与我的工作方式。", className: "swatch-profile" },
  { id: "experience-preview", number: "02", title: "经历", english: "EXPERIENCE", note: "实习经历与校园经历。", preview: "把经历做成一份可以展开的版型：做过什么、如何推进，以及从中学到了什么。", className: "swatch-experience" },
  { id: "works-preview", number: "03", title: "作品", english: "SELECTED WORKS", note: "炫图 AI、本科作品与网站共创记录。", preview: "作品会按项目目标、我的行动和结果来呈现，重点展示炫图 AI 社媒运营与本科作品集。", className: "swatch-works" },
  { id: "off-duty-preview", number: "04", title: "能力&爱好", english: "SKILLS & HOBBIES", note: "能力卡牌与我的缝纫抽屉。", preview: "从产品运营能力到缝纫手作，看看我的专业方法与生活中的耐心、审美和动手能力。", className: "swatch-hobby" },
];

const swatchHref = (id: string) => {
  if (id === "profile-preview") return "/about";
  if (id === "experience-preview") return "/experience";
  if (id === "works-preview") return "/works";
  if (id === "off-duty-preview") return "/skills-hobbies";
  return `#${id}`;
};

export default function Home() {
  return (
    <main className="atelier-page">
      <div className="atelier-shell">
        <aside className="identity-rail" aria-label="个人网站信息">
          <header className="rail-header">
            <p className="eyebrow">LZH / SAMPLE ROOM</p>
            <h1>李梓慧的<br />个人打样间</h1>
            <p className="rail-subtitle">Ideas are measured, cut, tested — and made real.</p>
          </header>
          <section className="rail-intro">
            <p className="section-label">CURRENT ROLE</p>
            <p className="role-line">产品运营</p>
            <p>我习惯从用户需求出发，拆解运营目标，用内容策划、数据复盘与跨团队协作，推动产品被理解、被使用并持续获得增长。</p>
          </section>
          <section className="contact-card" aria-label="基本信息与联系方式">
            <div className="contact-facts">
              <p><b>意向实习期</b><span>6个月</span></p>
              <p><b>意向岗位</b><span>产品运营</span></p>
              <p><b>年龄</b><span>23</span></p>
              <p><b>Base</b><span>上海</span></p>
              <p><b>电话</b><a href="tel:13994207205">13994207205</a></p>
              <p><b>邮箱</b><a href="mailto:752628681@qq.com">752628681@qq.com</a></p>
              <p><b>微信</b><span>Leah99802</span></p>
            </div>
            <figure className="wechat-code">
              <img src="/images/wechat-qr.png" alt="李梓慧的微信二维码" />
              <figcaption>SCAN TO CONNECT</figcaption>
            </figure>
          </section>
          <section className="material-legend" aria-label="网站板块图例">
            <p className="section-label">MATERIAL INDEX</p>
            {swatches.map((swatch) => (
              <a href={swatchHref(swatch.id)} key={swatch.id}>
                <span className={`legend-chip ${swatch.className}`} aria-hidden="true" />
                <span>{swatch.number}</span><span>{swatch.title}</span>
              </a>
            ))}
          </section>
          <div className="rail-footer">
            <p className="section-label">HOW TO USE</p>
            <p>点击一块布样，看看它准备被缝成什么。</p>
            <span className="made-label">MADE WITH AI + VIBE CODING</span>
          </div>
        </aside>

        <section className="workbench" id="atelier-board" aria-label="可交互的缝纫工作台">
          <div className="board-topline"><span>WORKTABLE 01</span><span>PORTFOLIO PATTERN · 2026</span></div>
          <div className="pattern-paper" aria-hidden="true"><span>PERSONAL PORTFOLIO</span><i /><small>CUT ON FOLD</small></div>
          <div className="thread-spool" aria-hidden="true"><span /></div>
          <div className="pin-cushion" aria-hidden="true"><i /><i /><i /></div>
          <figure className="pinned-photo">
            <span className="photo-pin" aria-hidden="true" />
            <img src="/images/sewing/scrunchie-process-2.jpg" alt="李梓慧制作的格纹与蕾丝发圈" />
            <figcaption>OFF DUTY SAMPLE / handmade by LZH</figcaption>
          </figure>
          <div className="board-copy">
            <p className="section-label">MY WORKING THREAD</p>
            <h2>把用户需求、产品体验与运营增长，<em>缝在一起。</em></h2>
            <div className="measuring-tape" aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => <span key={index}>{index + 1}</span>)}
            </div>
            <p>这张工作台不是成品展柜，而是我的思考与实践正在发生的地方。</p>
          </div>
          <nav className="fabric-navigation" aria-label="网站板块">
            {swatches.map((swatch) => (
              <a className={`fabric-swatch ${swatch.className}`} href={swatchHref(swatch.id)} key={swatch.id}>
                <span className="swatch-stitch" aria-hidden="true" />
                <span className="swatch-number">{swatch.number}</span>
                {swatch.id === "profile-preview" && (
                  <span className="profile-mini-photo"><img src="/images/profile-photo.webp" alt="" /></span>
                )}
                {swatch.id === "experience-preview" && (
                  <span className="experience-outline" aria-hidden="true">
                    <span className="internship-entry">
                      <i className="experience-icon icon-work" /><b>01</b> 实习经历
                      <small className="internship-list">
                        <span><time>2026.05–2026.08</time><em>咪咕视讯</em><i>产品运营实习生</i></span>
                        <span><time>2026.01–2026.04</time><em>炫图 AI</em><i>产品运营实习生</i></span>
                        <span><time>2024.01–2024.03</time><em>宁波黑蚁设计</em><i>工业设计师实习生</i></span>
                      </small>
                    </span>
                    <span><i className="experience-icon icon-campus" /><b>02</b> 校园经历</span>
                  </span>
                )}
                {swatch.id === "works-preview" && (
                  <span className="works-strip" aria-hidden="true">
                    <span><b>01 <i>LET&apos;S COOK</i></b><img src="/images/portfolio/lets-cook.jpg" alt="" /></span>
                    <span><b>02 <i>BRAND IP</i></b><img src="/images/portfolio/brand-ip.jpg" alt="" /></span>
                    <span><b>03 <i>BOXING APP</i></b><img src="/images/portfolio/boxing-app.jpg" alt="" /></span>
                    <span><b>04 <i>社媒账号</i></b><i className="social-thumb">DY / RED</i></span>
                  </span>
                )}
                <span className="swatch-title">{swatch.title}</span>
                <span className="swatch-english">{swatch.english}</span>
                <span className="swatch-note">{swatch.note}</span>
                <span className="swatch-action">点击展开 ↗</span>
              </a>
            ))}
          </nav>
          <p className="board-instruction">SELECT A FABRIC SWATCH · 点击布样展开</p>
          {swatches.map((swatch) => (
            <article className={`material-preview ${swatch.className}`} id={swatch.id} key={swatch.id}>
              <div className="preview-label"><span>{swatch.number}</span><span>FIRST FITTING</span></div>
              <p className="section-label">{swatch.english}</p>
              <h3>{swatch.title}</h3>
              <p>{swatch.preview}</p>
              <p className="preview-status">内页将在首页定稿后继续打样。</p>
              <a href="#atelier-board" className="preview-close">收起布样 ×</a>
            </article>
          ))}
        </section>
      </div>
      <footer className="landing-footer"><span>© 2026 李梓慧</span><span>AN INTERACTIVE PORTFOLIO IN THE MAKING</span></footer>
    </main>
  );
}
