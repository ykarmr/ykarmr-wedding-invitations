"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import updateEnvPath from "@/utils/updateEnvPath";

// 新郎・新婦それぞれの写真リスト
const groomPhotos = [
  { src: "/images/groom1.jpeg", position: "center top" },
  { src: "/images/groom2.jpeg", position: "center top" },
  { src: "/images/groom3.jpeg", position: "center top" },
];

const bridePhotos = [
  { src: "/images/bride1.jpeg", position: "center top" },
  { src: "/images/bride2.jpeg", position: "center top" },
  { src: "/images/bride3.jpeg", position: "center top" },
];

const messages = [
  {
    role: "新郎",
    name: "勇樹",
    nameRomaji: "Yuki",
    alt: "新郎 有村 勇樹",
    photos: groomPhotos,
  },
  {
    role: "新婦",
    name: "紗弥香",
    nameRomaji: "Sayaka",
    alt: "新婦 池上 紗弥香",
    photos: bridePhotos,
  },
];

const SLIDE_INTERVAL = 4000; // ミリ秒

type PhotoSlide = { src: string; position: string };

function PersonSlideshow({
  photos,
  alt,
  isEven,
}: {
  photos: PhotoSlide[];
  alt: string;
  isEven: boolean;
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 画像の存在チェック（onError で除外）
  const [checkedPhotos, setCheckedPhotos] = useState<PhotoSlide[]>([]);

  useEffect(() => {
    // 画像をプリロードして存在チェック
    let cancelled = false;
    const results: PhotoSlide[] = [];

    Promise.all(
      photos.map(
        (photo) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => {
              results.push(photo);
              resolve();
            };
            img.onerror = () => {
              resolve(); // 404 などはスキップ
            };
            img.src = updateEnvPath(photo.src);
          }),
      ),
    ).then(() => {
      if (!cancelled) {
        // 元の順序を維持
        const ordered = photos.filter((p) => results.includes(p));
        setCheckedPhotos(ordered.length > 0 ? ordered : [photos[0]]);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [photos]);

  const activePhotos = checkedPhotos.length > 0 ? checkedPhotos : [photos[0]];

  useEffect(() => {
    if (activePhotos.length <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % activePhotos.length);
    }, SLIDE_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activePhotos.length]);

  const goTo = useCallback(
    (idx: number) => {
      setCurrentIdx(idx);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCurrentIdx((prev) => (prev + 1) % activePhotos.length);
      }, SLIDE_INTERVAL);
    },
    [activePhotos.length],
  );

  return (
    <div className="relative w-full md:w-1/2 overflow-hidden flex-shrink-0 aspect-[4/3] group">
      {/* スライド画像 */}
      {activePhotos.map(({ src, position }, idx) => (
        <img
          key={src}
          src={updateEnvPath(src)}
          alt={idx === 0 ? alt : ""}
          className={`w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-[1500ms] ease-in-out [will-change:opacity] ${
            idx === currentIdx ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: position }}
        />
      ))}



      {/* ドットインジケーター（2枚以上ある場合のみ表示） */}
      {activePhotos.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {activePhotos.map((_, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              aria-label={`スライド ${idx + 1}`}
              onClick={() => goTo(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIdx
                  ? "bg-[var(--color-gold-light)] scale-125"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}

      {/* 常時表示の小さなドットインジケーター */}
      {activePhotos.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10 group-hover:opacity-0 transition-opacity duration-300">
          {activePhotos.map((_, idx) => (
            <div
              key={`static-dot-${idx}`}
              className={`rounded-full transition-all duration-500 ${
                idx === currentIdx
                  ? "w-4 h-1 bg-[var(--color-gold-light)]"
                  : "w-1 h-1 bg-white/40"
              }`}
            />
          ))}
        </div>
      )}

      {/* スライド番号バッジ（複数枚の場合） */}
      {activePhotos.length > 1 && (
        <div
          className="absolute top-3 right-3 z-10 text-white/60 text-[10px] tracking-widest select-none"
          style={{ fontFamily: "var(--font-vintage-serif)" }}
        >
          {String(currentIdx + 1).padStart(2, "0")}&nbsp;/&nbsp;
          {String(activePhotos.length).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

export function InvitationMessage() {
  const { ref, isInView } = useInView();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #fdf9f7 35%, #faf5f2 65%, #ffffff 100%)",
      }}
    >
      {/* アール・デコ調パターン */}
      <div className="pattern-art-deco" />

      {/* セクションヘッダー */}
      <div
        className="py-16 md:py-20 px-6 text-center relative z-10"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s ease",
        }}
      >
        <div className="decorative-line mb-4">
          <span
            className="text-sm tracking-[0.25em] uppercase text-[var(--color-text-light)]"
            style={{ fontFamily: "var(--font-vintage-serif)" }}
          >
            Bride & Groom
          </span>
        </div>
        <div className="vintage-flourish mb-4">❦</div>
      </div>

      {/* エディトリアルレイアウト */}
      {messages.map((msg, i) => {
        const isEven = i % 2 === 0;
        return (
          <div
            key={msg.role}
            className={`relative flex flex-col ${
              isEven ? "md:flex-row" : "md:flex-row-reverse"
            } border-t border-[var(--color-border-light)]`}
            style={{
              minHeight: "60vh",
              opacity: isInView ? 1 : 0,
              transform: isInView ? "translateY(0)" : "translateY(32px)",
              transition: `all 0.9s ease ${300 + i * 250}ms`,
            }}
          >
            {/* スライドショー写真エリア */}
            <PersonSlideshow
              photos={msg.photos}
              alt={msg.alt}
              isEven={isEven}
            />

            {/* テキストエリア */}
            <div
              className="flex-1 flex flex-col justify-center px-8 sm:px-12 md:px-14 lg:px-20 py-12 md:py-0 relative z-10"
              style={{ background: "inherit" }}
            >
              {/* ロールラベル */}
              <p
                className="text-[10px] tracking-[0.52em] uppercase text-[var(--color-gold)] mb-5 font-bold"
                style={{ fontFamily: "var(--font-vintage-serif)" }}
              >
                {msg.role}
              </p>

              {/* スクリプトフォント名（ローマ字） */}
              <h3
                className="text-6xl sm:text-7xl leading-none text-[var(--color-text-dark)] mb-1"
                style={{
                  fontFamily: "var(--font-vintage-script)",
                  fontWeight: 400,
                }}
              >
                {msg.nameRomaji}
              </h3>

              {/* 日本語名 */}
              <p
                className="text-lg sm:text-xl font-bold tracking-[0.3em] text-[var(--color-text-dark)] mb-8"
                style={{ fontFamily: "var(--font-mincho)" }}
              >
                {msg.name}
              </p>

              {/* ゴールドライン */}
              <div className="w-10 h-px bg-[var(--color-gold)] mb-8 opacity-70" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
