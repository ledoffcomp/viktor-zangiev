import type { CSSProperties } from "react";

interface EditorialPlaceholderProps {
  /** Номер кадра / архивная метка, например "ARCHIVE · 01" */
  indexLabel: string;
  /** Короткое описание кадра для редакции */
  caption: string;
  /** Путь к реальному фото в /public/media/ */
  src?: string;
  /** Позиция кадрирования изображения (CSS object-position) */
  objectPosition?: string;
  /** Ожидаемое имя файла в /public/media/ */
  assetHint?: string;
  /** Соотношение сторон контейнера */
  aspectClass?: string;
  /** Цветовое настроение документального кадра */
  tone?: "charcoal" | "mat" | "bronze" | "tokyo" | "mountain";
  /** Дополнительные классы */
  className?: string;
  /** Показать крупный водяной год/символ */
  watermark?: string;
  /** Скрыть текстовые подписи поверх фото (например, для фонового Hero) */
  minimalOverlay?: boolean;
}

const TONE_STYLES: Record<NonNullable<EditorialPlaceholderProps["tone"]>, CSSProperties> = {
  charcoal: {
    background:
      "radial-gradient(ellipse 68% 60% at 55% 32%, rgba(166, 138, 100, 0.14) 0%, rgba(28, 26, 24, 0.92) 60%, #141312 100%)",
  },
  mat: {
    background:
      "radial-gradient(ellipse 70% 62% at 48% 36%, rgba(158, 42, 43, 0.28) 0%, rgba(36, 25, 24, 0.94) 58%, #141312 100%)",
  },
  bronze: {
    background:
      "radial-gradient(ellipse 64% 58% at 60% 34%, rgba(166, 138, 100, 0.26) 0%, rgba(28, 25, 21, 0.92) 60%, #141312 100%)",
  },
  tokyo: {
    background:
      "radial-gradient(ellipse 75% 60% at 50% 28%, rgba(158, 42, 43, 0.22) 0%, rgba(24, 21, 20, 0.94) 55%, #111010 100%)",
  },
  mountain: {
    background:
      "radial-gradient(ellipse 80% 55% at 50% 22%, rgba(237, 232, 223, 0.12) 0%, rgba(28, 26, 24, 0.92) 62%, #141312 100%)",
  },
};

export function EditorialPlaceholder({
  indexLabel,
  caption,
  src,
  objectPosition = "center 22%",
  assetHint,
  aspectClass = "aspect-[4/5]",
  tone = "charcoal",
  className = "",
  watermark,
  minimalOverlay = false,
}: EditorialPlaceholderProps) {
  const imageSrc = src ?? (assetHint?.startsWith("/media/") ? assetHint : undefined);

  return (
    <div
      className={`group relative w-full overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-elevated)] ${aspectClass} ${className}`}
      style={TONE_STYLES[tone]}
      role={imageSrc ? undefined : "img"}
      aria-label={imageSrc ? undefined : caption}
    >
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt={caption}
            loading={minimalOverlay ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            style={{
              objectPosition,
              filter: "contrast(1.06) saturate(0.82) brightness(0.86) sepia(0.08)",
            }}
          />
          {/* Документальный градиент для читаемости подписей */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: minimalOverlay
                ? "linear-gradient(180deg, rgba(20,19,18,0.22) 0%, rgba(20,19,18,0.08) 55%, rgba(20,19,18,0.58) 100%)"
                : "linear-gradient(180deg, rgba(20,19,18,0.56) 0%, rgba(20,19,18,0.08) 38%, rgba(20,19,18,0.18) 68%, rgba(20,19,18,0.84) 100%)",
            }}
          />
        </>
      ) : (
        <>
          {/* Тонкая редакционная сетка видоискателя */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #EDE8DF 1px, transparent 1px), linear-gradient(to bottom, #EDE8DF 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          {watermark && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
            >
              <span className="font-display text-[clamp(4.5rem,11vw,9.5rem)] font-light tracking-[-0.03em] text-[var(--text-chalk)]/[0.06] leading-none">
                {watermark}
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[var(--line-hairline)] opacity-45"
          />
        </>
      )}

      {/* Угловые метки плёночного кадра */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[var(--line-bronze)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[var(--line-bronze)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[var(--line-bronze)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[var(--line-bronze)]"
      />

      {/* Подписи кадра */}
      {!minimalOverlay && (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-tabular text-[10px] tracking-[0.18em] uppercase text-[var(--accent-bronze)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
              {indexLabel}
            </span>
          </div>

          <p className="max-w-[38ch] text-[11px] md:text-xs leading-relaxed text-[var(--text-chalk)]/82 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
