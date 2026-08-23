const tabs = [
  { number: "01", label: "概述", href: "#profile", color: "blue" },
  { number: "02", label: "经历", href: "#experience", color: "green" },
  { number: "03", label: "作品", href: "#works", color: "yellow" },
  { number: "04", label: "爱好", href: "#off-duty", color: "coral" },
];

const experiences = [
  {
    date: "2026.05 — 2026.08",
    company: "咪咕视讯",
    role: "产品运营实习生",
    summary: "参与世界杯车载、音箱及智能屏运营，在复杂项目协作中把赛事内容、渠道配置和数据复盘连成闭环。",
    tags: ["赛事运营", "渠道协同", "数据分析"],
    result: "赛事期新增用户 111.6 万 · 较赛前增长 72%",
  },
  {
    date: "2026.01 — 2026.04",
    company: "炫图 AI",
    role: "产品运营实习生",
    summary: "围绕 AI 修图高频场景完成选题调研、脚本、录屏剪辑、发布和评论反馈整理，让内容成为产品与用户之间的试验场。",
    tags: ["内容策略", "用户洞察", "AI 产品"],
    result: "累计曝光 360W+ · 点赞 11W+ · 收藏 3.2W+",
  },
  {
    date: "2024.01 — 2024.03",
    company: "宁波黑蚁设计公司",
    role: "工业设计师实习生",
    summary: "通过用户访谈与行为分析洞察轻量化需求，并用 AIGC 辅助茶盖系列产品方案的快速迭代。",
    tags: ["用户调研", "产品设计", "AIGC"],
    result: "方案用户认同度提升 35%",
  },
];

const campus = [
  { time: "2025", title: "艺舍生活实验室", text: "主导“页边集”秋日文艺活动，拆解市集、展览与互动模块，线上报名占参与人数 30%。" },
  { time: "2023—2024", title: "图书馆信息中心", text: "独立运营校园小红书账号与宣传内容，单篇最高浏览量 2.3 万。" },
];

const works = [
  {
    number: "01",
    type: "CONTENT × PRODUCT",
    title: "炫图 AI 社媒运营",
    text: "从高频修图场景中寻找内容机会，用脚本、发布数据和评论反馈推动内容模板迭代。",
    metric: "360W+ 曝光 / 单条最高 9.4W+ 赞",
    className: "work-ai",
  },
  {
    number: "02",
    type: "SERVICE × APP",
    title: "Let’s Cook 共享厨房",
    text: "从访谈与问卷出发，完成用户旅程、服务蓝图、空间、硬件和 App 的系统设计。",
    metric: "用户研究 → 服务设计 → 产品体验",
    className: "work-cook",
    image: "/images/portfolio/lets-cook.jpg",
  },
  {
    number: "03",
    type: "AI × VIBE CODING",
    title: "这个个人网站",
    text: "从参考图、岗位定位与个人叙事出发，与 AI 一起完成信息架构、视觉语言、开发和迭代。",
    metric: "由我定义 · 与 AI 共同打样",
    className: "work-site",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="profile">
        <header className="topbar">
          <a className="brand" href="#profile" aria-label="返回首页">
            <span className="brand-mark">LZH</span>
            <span>个人打样间</span>
          </a>
          <nav className="mini-nav" aria-label="网站导航">
            {tabs.map((tab) => <a href={tab.href} key={tab.number}>{tab.number} {tab.label}</a>)}
          </nav>
        </header>

        <div className="hero-copy">
          <p className="eyebrow">ZIHUI&apos;S SAMPLE ROOM / 001</p>
          <h1>把用户需求、产品体验<br />与运营增长，<em>缝</em>在一起。</h1>
          <p className="intro">Hi，我是李梓慧。一名工业设计背景的产品与内容运营实践者，正在用内容、数据与 AI，把洞察变成可验证的体验。</p>
          <div className="hero-actions">
            <a className="primary-action" href="#works">查看我的打样记录</a>
            <span className="status"><i />正在寻找产品运营 / 产品经理机会</span>
          </div>
        </div>

        <div className="pattern-stack" aria-label="四个网站板块">
          {tabs.map((tab, index) => (
            <a className={`pattern-envelope ${tab.color}`} href={tab.href} key={tab.number} style={{ "--index": index } as React.CSSProperties}>
              <span className="envelope-tab">{tab.number} / {tab.label}</span>
              <span className="envelope-meta">OPEN SAMPLE</span>
            </a>
          ))}
          <div className="tracing-paper">
            <span className="paper-kicker">A PRODUCT OPERATOR IN THE MAKING</span>
            <strong>Ideas are only the beginning.</strong>
            <p>观察、打样、测试、拆掉不合适的线，然后再来一次。</p>
            <span className="stitch stitch-one" /><span className="stitch stitch-two" />
          </div>
        </div>

        <div className="hero-note"><span>BUILD NOTE 01</span><p>这个网站也是一件作品：由我定义，与 AI 共同完成。</p></div>
      </section>

      <section className="profile-strip" aria-label="个人能力概述">
        <div><span>MY LOOP</span><strong>需求洞察 → 产品体验 → 运营增长 → 数据反馈</strong></div>
        <ul>
          <li>用户研究</li><li>内容策略</li><li>数据分析</li><li>AI 协作</li><li>视觉表达</li>
        </ul>
      </section>

      <section className="sample-section experience-section" id="experience">
        <div className="section-heading">
          <div><span className="section-index">02 / EXPERIENCE</span><h2>走过的线，<br />都留下了针脚。</h2></div>
          <p>我喜欢从用户的真实反馈开始，把分散的信息整理成可以行动的判断，再用内容、产品和数据不断验证。</p>
        </div>

        <div className="experience-layout">
          <div className="timeline" aria-label="实习经历">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">0{index + 1}</div>
                <div className="timeline-card">
                  <div className="timeline-top"><span>{item.date}</span><span>{item.role}</span></div>
                  <h3>{item.company}</h3>
                  <p>{item.summary}</p>
                  <div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <strong className="result">{item.result}</strong>
                </div>
              </article>
            ))}
          </div>

          <aside className="campus-note">
            <span className="pin" />
            <p className="note-label">CAMPUS NOTES</p>
            <h3>校园里的<br />两次主动发起</h3>
            {campus.map(item => <div className="campus-item" key={item.title}><span>{item.time}</span><strong>{item.title}</strong><p>{item.text}</p></div>)}
          </aside>
        </div>
      </section>

      <section className="sample-section works-section" id="works">
        <div className="section-heading light-heading">
          <div><span className="section-index">03 / SELECTED WORKS</span><h2>把想法做出来，<br />再看它如何生长。</h2></div>
          <p>为产品运营岗位重新整理的三个核心案例：内容增长、产品体验，以及正在发生的 AI 共创。</p>
        </div>

        <div className="works-grid">
          {works.map((work) => (
            <article className={`work-card ${work.className}`} key={work.number}>
              {work.image && <img src={work.image} alt="Let’s Cook 共享厨房项目界面与产品展示" />}
              <div className="work-overlay" />
              <div className="work-top"><span>{work.number}</span><span>{work.type}</span></div>
              <div className="work-copy"><h3>{work.title}</h3><p>{work.text}</p><strong>{work.metric}</strong></div>
            </article>
          ))}
        </div>

        <div className="social-links" aria-label="炫图 AI 社媒账号">
          <span>CASE 01 / PUBLIC CHANNELS</span>
          <div>
            <a href="https://v.douyin.com/qdg3pDUwR6w/" target="_blank" rel="noreferrer">打开抖音主页 ↗</a>
            <a href="https://xhslink.cn/m/7eCZsUKFo9k" target="_blank" rel="noreferrer">打开小红书主页 ↗</a>
          </div>
        </div>

        <div className="portfolio-samples">
          <div className="portfolio-intro"><span>UNDERGRADUATE PORTFOLIO</span><h3>工业设计，教会我如何观察人与物之间的关系。</h3><p>除了完整案例，也保留了一些品牌、界面与产品打样。</p></div>
          <figure><img src="/images/portfolio/brand-ip.jpg" alt="邵小仙品牌 IP 设计展示" /><figcaption>品牌与 IP 设计 / 邵小仙</figcaption></figure>
          <figure><img src="/images/portfolio/boxing-app.jpg" alt="Boxing Anxiety 智能运动 App 界面展示" /><figcaption>智能运动设备 / Boxing Anxiety</figcaption></figure>
        </div>
      </section>

      <section className="sample-section off-duty-section" id="off-duty">
        <div className="section-heading">
          <div><span className="section-index">04 / SEWING DRAWER</span><h2>屏幕之外，<br />我也在做产品。</h2></div>
          <p>选布、试尺寸、踩下缝纫机，再拆掉不满意的线重新来过。缝纫让我保留对材料、细节和动手实现的敏感。</p>
        </div>

        <div className="sewing-collage">
          <figure className="sew-large"><img src="/images/sewing/sewing-collection.jpg" alt="李梓慧制作的发圈、化妆包与布艺作品合集" /><figcaption><span>01</span>我的布料实验桌</figcaption></figure>
          <figure className="sew-tall"><img src="/images/sewing/scrunchie-process-2.jpg" alt="缝纫机上的格纹蕾丝发圈" /><figcaption><span>02</span>Process / 发圈打样</figcaption></figure>
          <figure className="sew-small"><img src="/images/sewing/desk-details.jpg" alt="格纹发圈与手工小包细节" /><figcaption><span>03</span>最近喜欢的配色</figcaption></figure>
          <div className="sewing-quote"><span>OFF-DUTY NOTE</span><p>“做出来”是我理解世界的一种方式。</p><i className="thread-loop" /></div>
        </div>
      </section>

      <section className="build-log">
        <div className="log-tag">BUILD LOG / VIBE CODING</div>
        <div className="log-copy"><h2>这个网站，也是一份产品打样记录。</h2><p>目标定义 → 参考分析 → 信息架构 → AI 协作 → 前端实现 → 持续迭代</p></div>
        <div className="log-version"><span>NOW</span><strong>v0.1</strong><small>第一版打样完成</small></div>
      </section>

      <footer>
        <p className="footer-kicker">LET&apos;S MAKE SOMETHING USEFUL</p>
        <h2>下一根线，<br />也许可以从一次交流开始。</h2>
        <a className="email-link" href="mailto:752628681@qq.com">752628681@qq.com ↗</a>
        <div className="footer-bottom"><span>李梓慧的个人打样间 © 2026</span><a href="#profile">回到顶部 ↑</a></div>
      </footer>
    </main>
  );
}
