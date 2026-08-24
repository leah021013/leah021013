"use client";

import { useRef, useState } from "react";

const photos = [
  { number: "01", src: "/images/profile-gallery/life-01.jpg", position: "center center" },
  { number: "02", src: "/images/profile-gallery/life-02.jpg", position: "center 36%" },
  { number: "03", src: "/images/profile-gallery/life-03.jpg", position: "68% center" },
  { number: "04", src: "/images/profile-gallery/life-04.jpg", position: "55% center" },
];

export default function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<number | null>(null);

  const show = (index: number) => setCurrent((index + photos.length) % photos.length);

  return (
    <section className="photo-sample-book" aria-label="个人照片样片册">
      <div className="sample-book-label">
        <span>PHOTO SAMPLES</span>
        <small>左右滑动或点击箭头查看</small>
      </div>
      <div
        className="photo-stage"
        tabIndex={0}
        aria-roledescription="轮播图"
        aria-label={`第 ${current + 1} 张，共 ${photos.length} 张个人照片`}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") show(current - 1);
          if (event.key === "ArrowRight") show(current + 1);
        }}
        onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const end = event.changedTouches[0]?.clientX ?? touchStart.current;
          const distance = end - touchStart.current;
          if (Math.abs(distance) > 42) show(current + (distance < 0 ? 1 : -1));
          touchStart.current = null;
        }}
      >
        <div className="photo-track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {photos.map((photo, index) => (
            <figure className="photo-placeholder" key={photo.number} aria-hidden={index !== current}>
              <img src={photo.src} alt={`李梓慧的生活照片 ${index + 1}`} draggable="false" style={{ objectPosition: photo.position }} />
              <span className="photo-corner">SAMPLE {photo.number}</span>
              <figcaption>生活中的我<small>PHOTO TO BE ADDED</small></figcaption>
            </figure>
          ))}
        </div>
        <button className="carousel-arrow carousel-previous" type="button" onClick={() => show(current - 1)} aria-label="查看上一张照片">‹</button>
        <button className="carousel-arrow carousel-next" type="button" onClick={() => show(current + 1)} aria-label="查看下一张照片">›</button>
      </div>
      <div className="photo-pagination" aria-label="选择照片">
        {photos.map((photo, index) => (
          <button className={index === current ? "is-current" : ""} type="button" onClick={() => show(index)} aria-label={`查看第 ${index + 1} 张照片`} aria-current={index === current ? "true" : undefined} key={photo.number}>{photo.number}</button>
        ))}
      </div>
    </section>
  );
}
