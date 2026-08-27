import type { Metadata } from "next";
import PhotoCarousel from "./PhotoCarousel";

const profileTags = ["用户洞察", "内容策划", "数据复盘", "AI 工具", "跨团队协作", "工业设计背景"];

export const metadata: Metadata = {
  title: "个人简介 | 李梓慧的个人打样间",
  description: "认识产品运营方向的李梓慧：个人介绍、能力标签、简历与联系方式。",
  openGraph: {
    title: "个人简介 | 李梓慧的个人打样间",
    description: "认识产品运营方向的李梓慧：个人介绍、能力标签、简历与联系方式。",
    images: [],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "个人简介 | 李梓慧的个人打样间",
    description: "认识产品运营方向的李梓慧：个人介绍、能力标签、简历与联系方式。",
    images: [],
  },
};

export default function AboutPage() {
  return (
    <main className="profile-page" id="profile-top">
      <section className="profile-first-screen">
        <header className="profile-header">
          <a className="profile-brand" href="/" aria-label="返回首页">
            <span>LZH / SAMPLE ROOM</span>
            <strong>李梓慧的个人打样间</strong>
          </a>
          <nav className="profile-nav" aria-label="网站主导航">
            <a className="is-active" href="/about" aria-current="page">个人简介</a>
            <a href="/experience">经历</a>
            <a href="/works">作品</a>
            <a href="/skills-hobbies">能力&amp;爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭个人简介并返回首页">×</a>
        </header>

        <div className="profile-workspace">
          <PhotoCarousel />

          <section className="profile-copy">
            <p className="profile-kicker"><span /> HELLO / 你好，很高兴认识你</p>
            <h1>Hi，<br />我是李梓慧</h1>
            <p className="profile-role">PRODUCT OPERATIONS <i /> 产品运营</p>
            <p className="profile-statement">我喜欢从用户需求出发，把复杂问题梳理清楚，用内容策划、数据复盘与协作推进，让好产品真正被看见、被理解、被使用。</p>
            <div className="profile-tags" aria-label="能力标签">
              {profileTags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="profile-actions">
              <a className="resume-button" href="/lizihui-resume.pdf" download="李梓慧-28届-华东理工大学-实习6个月-立即到岗.pdf">下载简历 <span>↓</span></a>
              <a className="contact-button" href="#contact-modal">联系我 <span>↗</span></a>
            </div>
          </section>
        </div>

        <a className="continue-scroll" href="#next-profile"><span>继续下滑，探索更多</span><i>↓</i></a>
      </section>

      <section className="education-section" id="next-profile" aria-labelledby="education-title">
        <div className="education-heading">
          <p>02 / LEARNING COORDINATES</p>
          <h2 id="education-title">我的学习坐标</h2>
          <span>从设计出发，在产品与用户之间继续探索。</span>
        </div>
        <div className="education-route">
          <div className="route-line" aria-hidden="true" />
          <i className="location-pin pin-ningbo" aria-hidden="true" />
          <i className="location-pin pin-ecust" aria-hidden="true" />

          <article className="education-card education-card-ningbo">
            <figure><img src="/images/education/ningbo-university.webp" alt="宁波大学校门" /></figure>
            <div className="education-card-copy">
              <div className="education-card-meta"><time>2021.09—2025.06</time><span>01 / UNDERGRADUATE</span></div>
              <div className="education-card-title"><h3>宁波大学</h3><b>双一流</b></div>
              <p className="education-major">工业设计（本科）</p>
              <p className="education-courses"><b>相关课程</b>设计管理、设计信息研究、产品整合创新设计、人机工程研究、设计原理、论文写作</p>
            </div>
          </article>

          <article className="education-card education-card-ecust">
            <figure><img src="/images/education/ecust.webp" alt="华东理工大学校门" /></figure>
            <div className="education-card-copy">
              <div className="education-card-meta"><time>2025.09—至今</time><span>02 / POSTGRADUATE</span></div>
              <div className="education-card-title"><h3>华东理工大学</h3><b>211</b></div>
              <p className="education-major">工业设计工程（硕士）</p>
              <p className="education-courses"><b>相关课程</b>用户研究、服务设计、界面设计、产品商业规划、健康产品设计与开发、品牌形象设计</p>
            </div>
          </article>
        </div>
      </section>

      <aside className="contact-modal" id="contact-modal" aria-label="联系李梓慧">
        <a className="contact-backdrop" href="#profile-top" aria-label="关闭联系卡片" />
        <div className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-title">
          <div className="contact-dialog-head">
            <p>CONTACT CARD / 04</p>
            <a href="#profile-top" aria-label="关闭联系卡片">×</a>
          </div>
          <h2 id="contact-title">期待和你聊聊。</h2>
          <div className="contact-details">
            <p><span>电话</span><a href="tel:13994207205">13994207205</a></p>
            <p><span>邮箱</span><a href="mailto:752628681@qq.com">752628681@qq.com</a></p>
            <p><span>微信</span><b>Leah99802</b></p>
          </div>
          <figure>
            <img src="/images/wechat-qr.png" alt="李梓慧的微信二维码" />
            <figcaption>微信扫码联系我</figcaption>
          </figure>
        </div>
      </aside>
    </main>
  );
}
