"use client";

import { useEffect, useRef, useState } from "react";

const posts = [
  { src: "/videos/social/video-01.mp4", label: "AI 修图效果展示", views: "281w播放", likes: "9.4w点赞" },
  { src: "/videos/social/video-02.mp4", label: "人像氛围感改造", views: "43.6w播放", likes: "7k+点赞" },
  { src: "/videos/social/video-03.mp4", label: "一键换装前后对比", views: "11.0w播放" },
  { src: "/videos/social/video-04.mp4", label: "产品功能场景演示", views: "15.0w播放" },
  { src: "/videos/social/video-05.mp4", label: "AI 玩法内容测试", views: "1.4w播放" },
  { src: "/videos/social/video-06.mp4", label: "社媒趋势快速响应", views: "8k+播放" },
];

export default function SocialMediaShowcase() {
  const [activePost, setActivePost] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const openPost = (index: number) => {
    setIsMuted(true);
    setActivePost(index);
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  return (
    <>
      <section className="social-showcase" aria-label="炫图 AI 社媒运营成果">
        <div className="social-profile-board">
          <div className="social-profile-heading">
            <p>ACCOUNT ARCHIVE / 账号档案</p>
            <h2>把产品亮点，转译成用户愿意停留的内容</h2>
            <span>负责抖音、小红书内容策划与账号运营，以视觉化案例降低 AI 产品理解门槛。</span>
          </div>

          <div className="social-profile-stack" aria-label="抖音与小红书账号主页截图">
            <a className="social-profile-card social-profile-xhs" href="https://xhslink.cn/m/7eCZsUKFo9k" target="_blank" rel="noreferrer" aria-label="打开爱吃双皮奶的小红书主页">
              <span>XIAOHONGSHU / 小红书</span>
              <img src="/images/works/social/xiaohongshu-profile-new.jpg" alt="爱吃双皮奶小红书账号主页" />
              <b>进入主页 ↗</b>
            </a>
            <a className="social-profile-card social-profile-douyin" href="https://v.douyin.com/qdg3pDUwR6w/" target="_blank" rel="noreferrer" aria-label="打开葡萄柠檬茶的抖音主页">
              <span>DOUYIN / 抖音</span>
              <img src="/images/works/social/douyin-profile-new.jpg" alt="葡萄柠檬茶抖音账号主页" />
              <b>进入主页 ↗</b>
            </a>
          </div>

          <div className="social-metrics" aria-label="社媒运营核心数据">
            <div><strong>360w+</strong><span>累计全网曝光</span></div>
            <div><strong>11w+</strong><span>累计点赞</span></div>
            <div><strong>3.2w+</strong><span>累计收藏</span></div>
          </div>
          <div className="social-highlights">
            <p><b>9.4w+</b> 单条最高获赞</p>
            <p><b>2.6w+</b> 单条最高收藏</p>
            <p><b>400+</b> 带动账号涨粉</p>
          </div>
          <p className="social-result-note">有效提升炫图 AI 的产品曝光与用户认知。</p>
        </div>

        <div className="social-phone-column">
          <div className="social-phone-copy">
            <p>CONTENT FEED / 代表内容</p>
            <span>上下滑动并点击帖子</span>
          </div>
          <div className="social-phone" aria-label="可交互的社媒帖子手机界面">
            <div className="social-phone-notch" aria-hidden="true" />
            <div className="social-phone-header"><b>葡萄柠檬茶</b><span>炫图 AI 内容实验室</span></div>
            <div className="social-post-grid" tabIndex={0} aria-label="可上下滑动的代表内容列表">
              {posts.map((post, index) => (
                <button type="button" onClick={() => openPost(index)} key={post.src} aria-label={`播放：${post.label}`}>
                  <video src={`${post.src}#t=0.1`} muted playsInline preload="metadata" aria-hidden="true" />
                  <span className="social-post-play" aria-hidden="true">▶</span>
                  <span className="social-post-stat"><b>{post.views}</b>{post.likes && <i>{post.likes}</i>}</span>
                </button>
              ))}
            </div>
            <div className="social-phone-nav" aria-hidden="true"><span>首页</span><span>发现</span><b>＋</b><span>消息</span><span>我</span></div>
          </div>
          <p className="social-safety-note"><span aria-hidden="true">⌁</span> 视频默认静音，声音由你决定</p>
        </div>
      </section>

      {activePost !== null && (
        <div className="social-video-modal" role="dialog" aria-modal="true" aria-label={`正在播放：${posts[activePost].label}`} onMouseDown={() => setActivePost(null)}>
          <div className="social-video-dialog" onMouseDown={(event) => event.stopPropagation()}>
            <button className="social-video-close" type="button" onClick={() => setActivePost(null)} aria-label="关闭视频">×</button>
            <div className="social-video-heading"><span>POST {String(activePost + 1).padStart(2, "0")}</span><strong>{posts[activePost].label}</strong></div>
            <div className="social-video-stage">
              <video
                ref={videoRef}
                src={posts[activePost].src}
                autoPlay
                muted={isMuted}
                playsInline
                controls
                onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
              />
              <div className="social-video-overlay-stats" aria-label="该视频数据">
                <b>{posts[activePost].views}</b>
                {posts[activePost].likes && <span>{posts[activePost].likes}</span>}
              </div>
            </div>
            <button className={`social-unmute ${isMuted ? "is-muted" : ""}`} type="button" onClick={toggleMute} aria-label={isMuted ? "解除静音" : "静音"}>
              <span aria-hidden="true">{isMuted ? "◖×" : "◖))"}</span>{isMuted ? "已静音 · 点击开启声音" : "声音已开启"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
