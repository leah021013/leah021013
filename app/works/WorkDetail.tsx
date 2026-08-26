import type { WorkRecord } from "./worksData";
import { workRecords } from "./worksData";
import SocialMediaShowcase from "./SocialMediaShowcase";
import VibeCodingShowcase from "./VibeCodingShowcase";

export default function WorkDetail({ record }: { record: WorkRecord }) {
  return (
    <main className={`profile-page work-detail-page work-detail-${record.theme}`}>
      <section className="work-detail-screen">
        <header className="profile-header">
          <a className="profile-brand" href="/" aria-label="返回首页"><span>LZH / SAMPLE ROOM</span><strong>李梓慧的个人打样间</strong></a>
          <nav className="profile-nav" aria-label="网站主导航">
            <a href="/about">个人简介</a><a href="/experience">经历</a><a className="is-active" href="/works" aria-current="page">作品</a><a href="/skills-hobbies">能力&amp;爱好</a>
          </nav>
          <a className="profile-close" href="/" aria-label="关闭作品详情并返回首页">×</a>
        </header>

        <div className="work-detail-layout">
          <aside className="work-detail-index" aria-label="作品分类">
            <a className="work-detail-back" href="/works">← 返回全部作品</a>
            {workRecords.map((item) => (
              <a className={`work-detail-thumb ${item.slug === record.slug ? "is-current" : ""}`} href={`/works/${item.slug}`} key={item.slug} aria-current={item.slug === record.slug ? "page" : undefined}>
                <img src={item.image} alt="" /><span><b>{item.number}</b><strong>{item.title}</strong><small>{item.english}</small></span>
              </a>
            ))}
          </aside>

          <article className={`work-detail-content ${record.gallery?.length ? "has-gallery" : ""} ${record.theme === "social" ? "has-social" : ""} ${record.theme === "vibe" ? "has-vibe" : ""}`}>
            <div className="work-detail-title"><p>{record.english} / WORK SAMPLE</p><h1>{record.title}</h1><span>{record.description}</span></div>
            {record.theme === "social" ? <SocialMediaShowcase /> : record.theme === "vibe" ? <VibeCodingShowcase /> : record.gallery?.length ? (
              <div className="work-detail-gallery" aria-label={`${record.title}作品图片，共 ${record.gallery.length} 页`}>
                {record.gallery.map((image, index) => (
                  <figure key={image}>
                    <img src={image} alt={`${record.title}第 ${index + 1} 页`} loading={index === 0 ? "eager" : "lazy"} />
                    <figcaption>{String(index + 1).padStart(2, "0")} / {String(record.gallery?.length).padStart(2, "0")}</figcaption>
                  </figure>
                ))}
              </div>
            ) : <div className="work-detail-empty" aria-label={`${record.title}内容区域，后续补充`} />}
          </article>
        </div>
      </section>
    </main>
  );
}
