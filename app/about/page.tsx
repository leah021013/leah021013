import type { Metadata } from "next";

const profileTags = ["用户洞察", "内容策划", "数据复盘", "AI 工具", "跨团队协作", "工业设计背景"];

const photoSamples = [
  { number: "01", note: "生活中的我" },
  { number: "02", note: "工作状态" },
  { number: "03", note: "校园片段" },
  { number: "04", note: "手作时刻" },
];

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
            <a href="/#experience-preview">经历</a>
            <a href="/#works-preview">作品</a>
            <a href="/#off-duty-preview">爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭个人简介并返回首页">×</a>
        </header>

        <div className="profile-workspace">
          <section className="photo-sample-book" aria-label="个人照片样片册">
            <div className="sample-book-label">
              <span>PHOTO SAMPLES</span>
              <small>左右滑动查看 · 照片待添加</small>
            </div>
            <div className="photo-track">
              {photoSamples.map((photo) => (
                <figure className="photo-placeholder" id={`photo-${photo.number}`} key={photo.number}>
                  <span className="photo-corner">SAMPLE {photo.number}</span>
                  <div className="photo-empty-mark" aria-hidden="true"><i /><i /></div>
                  <figcaption>{photo.note}<small>PHOTO TO BE ADDED</small></figcaption>
                </figure>
              ))}
            </div>
            <div className="photo-pagination" aria-label="选择照片">
              {photoSamples.map((photo) => <a href={`#photo-${photo.number}`} key={photo.number}>{photo.number}</a>)}
            </div>
          </section>

          <section className="profile-copy">
            <p className="profile-kicker"><span /> HELLO / 你好，很高兴认识你</p>
            <h1>Hi，<br />我是李梓慧。</h1>
            <p className="profile-role">PRODUCT OPERATIONS <i /> 产品运营</p>
            <p className="profile-statement">我喜欢从用户需求出发，把复杂问题梳理清楚，用内容策划、数据复盘与协作推进，让好产品真正被看见、被理解、被使用。</p>
            <div className="profile-tags" aria-label="能力标签">
              {profileTags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="profile-actions">
              <a className="resume-button" href="/lizihui-resume.pdf" download="李梓慧-产品运营简历.pdf">下载简历 <span>↓</span></a>
              <a className="contact-button" href="#contact-modal">联系我 <span>↗</span></a>
            </div>
          </section>
        </div>

        <a className="continue-scroll" href="#next-profile"><span>继续下滑，探索更多</span><i>↓</i></a>
      </section>

      <section className="profile-next-placeholder" id="next-profile" aria-label="个人简介下一部分预留区域">
        <span>02 / NEXT SAMPLE</span>
        <h2>下一块布样，<br />等待继续打版。</h2>
        <p>这里已经为个人简介的下一部分留好位置。下一轮，我们再一起决定它要讲什么。</p>
        <a href="#profile-top">返回顶部 ↑</a>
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
