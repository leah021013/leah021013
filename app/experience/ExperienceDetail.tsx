import type { ExperienceRecord } from "./experienceData";

export default function ExperienceDetail({ record }: { record: ExperienceRecord }) {
  return (
    <main className={`profile-page experience-detail-page experience-detail-${record.theme}`}>
      <section className="experience-detail-screen">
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
          <a className="profile-close" href="/" aria-label="关闭经历详情并返回首页">×</a>
        </header>

        <div className="experience-detail-workspace">
          <aside className="detail-fabric-column" aria-label={`${record.company}经历布样`}>
            <div className="detail-fabric-sample">
              <span className="detail-fabric-pattern" aria-hidden="true" />
              <span className="detail-fabric-index">NO.{record.number}</span>
              <div>
                <small>{record.patternLabel}</small>
                <strong>{record.company}</strong>
                <i />
                <b>{record.role}</b>
              </div>
              <time>{record.date}</time>
            </div>
            <div className="detail-color-chips" aria-label="本页布料色卡"><i /><i /><i /><i /></div>
          </aside>

          <article className="experience-detail-copy">
            <a className="experience-back" href="/experience">← 返回全部经历</a>
            <p className="detail-eyebrow">{record.english} / INTERNSHIP SAMPLE</p>
            <h1>{record.company}</h1>
            {record.legalName && <p className="detail-legal-name">{record.legalName}</p>}
            <div className="detail-role-line"><b>{record.role}</b><span>{record.date}</span><span>{record.location}</span></div>
            <p className="detail-summary">{record.summary}</p>

            <div className="detail-stats" aria-label="经历关键数据">
              {record.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            </div>

            <section className="detail-highlights" aria-label="主要工作与成果">
              {record.highlights.map((highlight, index) => (
                <article key={highlight.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h2>{highlight.title}</h2><p>{highlight.text}</p></div>
                </article>
              ))}
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}
