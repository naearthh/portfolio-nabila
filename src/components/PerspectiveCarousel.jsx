import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * 3D Perspective Carousel for featured projects and compact archive cards.
 * Active item sits flat in the center; adjacent items angle inward in 3D space.
 */
export default function PerspectiveCarousel({
  items = [],
  renderCard,
  onSelect,
  compact = false,
  className = '',
}) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const count = items.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  if (count === 0) {
    return (
      <div
        className={`rounded-xl border border-line bg-card px-6 py-12 text-center text-sm text-muted ${className}`}
      >
        {t.carousel.empty}
      </div>
    );
  }

  const stageHeight = compact
    ? 'h-[260px] sm:h-[300px]'
    : 'h-[410px] sm:h-[460px]';
  const cardWidth = compact
    ? 'w-[min(76vw,250px)] sm:w-[300px]'
    : 'w-[min(84vw,300px)] sm:w-[360px]';
  const stepX = compact ? 215 : 275;
  const stepZ = compact ? 110 : 130;

  return (
    <div
      className={`relative select-none ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
    >
      <div
        className={`relative mx-auto flex w-full max-w-5xl items-center justify-center overflow-hidden ${stageHeight}`}
        style={{ perspective: '1200px' }}
      >
        {items.map((item, index) => {
          let offset = index - safeIndex;
          if (count > 2) {
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
          }

          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2;
          const isActive = offset === 0;

          const translateX = offset * stepX;
          const translateZ = isActive ? 0 : -stepZ * absOffset;
          const rotateY = offset === 0 ? 0 : offset > 0 ? -22 : 22;
          const scale = isActive ? 1 : Math.max(0.76, 1 - absOffset * 0.13);
          const opacity = !isVisible ? 0 : isActive ? 1 : absOffset === 1 ? 0.78 : 0.35;

          return (
            <div
              key={item.id ?? index}
              onClick={() => {
                if (isActive) {
                  onSelect?.(item);
                } else {
                  setActiveIndex(index);
                }
              }}
              aria-hidden={!isVisible}
              className={`absolute cursor-pointer transition-all duration-500 ease-out ${cardWidth}`}
              style={{
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 20 - absOffset,
                pointerEvents: isVisible ? 'auto' : 'none',
                transformStyle: 'preserve-3d',
              }}
            >
              {renderCard ? (
                renderCard(item, { isActive, offset })
              ) : (
                <div className="overflow-hidden rounded-2xl border border-line bg-card p-5">
                  <p className="font-semibold text-ink">{item.title}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.carousel.previous}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5">
            {items.map((item, index) => (
              <button
                key={item.id ?? index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${index + 1} / ${count}`}
                aria-current={index === safeIndex ? 'true' : undefined}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  index === safeIndex
                    ? 'w-6 bg-accent'
                    : 'w-1.5 bg-line hover:bg-muted'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={t.carousel.next}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
