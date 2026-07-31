"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import updateEnvPath from "@/utils/updateEnvPath";

const photos = [
  { src: "/images/invitation_gallery1.jpg", alt: "Couple photo 1" },
  { src: "/images/invitation_gallery2.jpg", alt: "Couple photo 2" },
  { src: "/images/invitation_gallery3.jpg", alt: "Couple photo 3" },
  { src: "/images/invitation_gallery4.jpg", alt: "Couple photo 4" },
  { src: "/images/invitation_gallery5.jpg", alt: "Couple photo 5" },
];

const SLIDE_INTERVAL = 5000;

export function InvitationGallery() {
  const { ref, isInView } = useInView();
  const [currentIdx, setCurrentIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % photos.length);
    }, SLIDE_INTERVAL);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goTo = useCallback(
    (idx: number) => {
      setCurrentIdx(idx);
      startTimer();
    },
    [startTimer],
  );

  const goPrev = useCallback(() => {
    goTo((currentIdx - 1 + photos.length) % photos.length);
  }, [currentIdx, goTo]);

  const goNext = useCallback(() => {
    goTo((currentIdx + 1) % photos.length);
  }, [currentIdx, goTo]);

  // キーボード操作
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goPrev, goNext]);

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-black">
      {/* ノイズテクスチャ */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none mix-blend-overlay z-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height%3D'100%25' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ゴールドフレーム */}
      <div className="absolute inset-4 sm:inset-6 border border-[var(--color-gold)]/25 z-20 pointer-events-none" />
      <div className="absolute inset-5 sm:inset-7 border border-double border-[var(--color-gold)]/15 z-20 pointer-events-none" />

      {/* セクションヘッダー */}
      <div
        className="relative z-10 text-center pt-16 pb-8 transition-all duration-700"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(16px)",
        }}
      >
        <div className="decorative-line mb-4">
          <span
            className="text-xs tracking-[0.4em] uppercase text-white/60"
            style={{ fontFamily: "var(--font-vintage-serif)" }}
          >
            Gallery
          </span>
        </div>
        <div
          className="text-xl text-[var(--color-gold-light)] mb-4"
          style={{ fontFamily: "var(--font-vintage-serif)", letterSpacing: "0.3em" }}
        >
          ❦
        </div>
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.2em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
          style={{ fontFamily: "var(--font-vintage-serif)" }}
        >
          Photo Gallery
        </h2>
        <p
          className="mt-4 text-xs tracking-[0.38em] text-white/45"
          style={{ fontFamily: "var(--font-vintage-serif)" }}
        >
          Our Precious Moments
        </p>
      </div>

      {/* スライドショー本体（16:9） */}
      <div
        className={`relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pb-12 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{ transitionDelay: "150ms" }}
      >
        {/* 16:9 コンテナ */}
        <div className="relative w-full aspect-video overflow-hidden group">
          {/* スライド画像 */}
          {photos.map((photo, idx) => (
            <img
              key={photo.src}
              src={updateEnvPath(photo.src)}
              alt={photo.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                idx === currentIdx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* ヴィネット */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none z-10" />

          {/* 左矢印 */}
          <button
            type="button"
            aria-label="前の写真"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white/70 hover:bg-black/70 hover:text-white hover:border-white/50 transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* 右矢印 */}
          <button
            type="button"
            aria-label="次の写真"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white/70 hover:bg-black/70 hover:text-white hover:border-white/50 transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* スライド番号 */}
          <div
            className="absolute top-3 right-4 z-20 text-white/50 text-[10px] tracking-widest select-none"
            style={{ fontFamily: "var(--font-vintage-serif)" }}
          >
            {String(currentIdx + 1).padStart(2, "0")}&nbsp;/&nbsp;
            {String(photos.length).padStart(2, "0")}
          </div>
        </div>

        {/* ドットインジケーター */}
        <div className="flex justify-center gap-2 mt-5">
          {photos.map((_, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              aria-label={`スライド ${idx + 1}`}
              onClick={() => goTo(idx)}
              className={`rounded-full transition-all duration-500 ${
                idx === currentIdx
                  ? "w-6 h-1 bg-[var(--color-gold-light)]"
                  : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
