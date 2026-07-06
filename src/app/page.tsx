import { Suspense } from "react";
import { InvitationCountdown } from "@/components/InvitationCountdown";
import { InvitationCover } from "@/components/InvitationCover";
import { InvitationEventInfo } from "@/components/InvitationEventInfo";
import { InvitationFusen } from "@/components/InvitationFusen";
import { InvitationGallery } from "@/components/InvitationGallery";
import { InvitationGreeting } from "@/components/InvitationGreeting";
import { InvitationMessage } from "@/components/InvitationMessage";
import { InvitationRsvp } from "@/components/InvitationRsvp";

export default function InvitationPage() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      <main className="w-full">
        {/* 1. 表紙 */}
        <InvitationCover />

        {/* 2. 招待状の挨拶文 */}
        <InvitationGreeting />

        {/* 3. 新郎新婦からの一言（写真付き・ふたりを紹介） */}
        <InvitationMessage />

        {/* 4. フォトギャラリー（写真で魅せる） */}
        <InvitationGallery />

        {/* 5. カウントダウン（当日への期待感を高める） */}
        <InvitationCountdown />

        {/* 6. 個別付箋（クエリパラメータ role に応じて表示） */}
        <Suspense
          fallback={
            <div className="py-12 text-center text-xs opacity-50 font-mincho">
              Loading...
            </div>
          }
        >
          <InvitationFusen />
        </Suspense>

        {/* 7. 開催概要 & アクセス */}
        <Suspense
          fallback={
            <div className="py-12 text-center text-xs opacity-50 font-mincho">
              Loading...
            </div>
          }
        >
          <InvitationEventInfo />
        </Suspense>

        {/* 8. RSVP（出欠フォーム） */}
        <InvitationRsvp />
      </main>

      {/* フッター */}
      <footer className="py-14 bg-[var(--color-beige-light)] border-t border-[var(--color-border-light)] text-center font-mincho">
        <div
          className="mb-4 text-[var(--color-gold)]"
          style={{
            fontFamily: "var(--font-vintage-serif)",
            letterSpacing: "0.35em",
            fontSize: "0.9rem",
            opacity: 0.55,
            textShadow: "0 0 10px rgba(200, 148, 28, 0.3)",
          }}
        >
          — ✦ —
        </div>
        <p className="text-xs text-[var(--color-text-light)] tracking-widest">
          © 2026 Yuki &amp; Sayaka. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
