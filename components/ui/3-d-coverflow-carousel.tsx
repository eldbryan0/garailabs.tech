"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const ChevronLeftIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export interface CarouselItem {
  tag?: string;
  titleLine1: string;
  titleLine2?: string;
  desc?: string;
  img: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface CoverFlowCarouselProps {
  items?: CarouselItem[];
  sectionLabel?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
  onCtaClick?: (item: CarouselItem) => void;
  id?: string;
  theme?: "dark" | "light";
}

export const defaultItems: CarouselItem[] = [
  {
    tag: "01 / SIGNAL",
    titleLine1: "GAIA",
    titleLine2: "ORGANISM",
    desc: "A market-reading model that makes its next move legible.",
    img: "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
    ctaText: "Open case study",
    ctaUrl: "/gaia",
  },
  {
    tag: "02 / ROUTE",
    titleLine1: "AGRIVIL",
    titleLine2: "MARKET",
    desc: "A fresher route from smallholder farms to residence halls.",
    img: "/assets/backup/project-carousel/hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png",
    ctaText: "Open case study",
    ctaUrl: "/agrivil",
  },
  {
    tag: "03 / EXCHANGE",
    titleLine1: "KNUST",
    titleLine2: "BAZAAR",
    desc: "A small city in your pocket, built for campus life.",
    img: "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    ctaText: "Open case study",
    ctaUrl: "/knust-bazaar",
  },
  {
    tag: "04 / PLAYGROUND",
    titleLine1: "GAR AI",
    titleLine2: "STUDIO",
    desc: "Generative systems, motion studies, and useful little experiments.",
    img: "/sculptures/greek-kings-1.png",
    ctaText: "Enter studio",
    ctaUrl: "/studio",
  },
];

export function CoverFlowCarousel({
  items = defaultItems,
  sectionLabel = "MOTION INDEX",
  autoplay = true,
  autoplayDelay = 5000,
  className = "",
  onCtaClick,
  id,
  theme = "dark",
}: CoverFlowCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const total = items.length;
  const isLight = theme === "light";

  const nextSlide = useCallback(() => {
    setCurrentIndex((previous) => (previous + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((previous) => (previous - 1 + total) % total);
  }, [total]);

  const goToSlide = (index: number) => setCurrentIndex(index % total);

  useEffect(() => {
    if (!autoplay || isHovered || total <= 1) return;
    const interval = window.setInterval(nextSlide, autoplayDelay);
    return () => window.clearInterval(interval);
  }, [autoplay, autoplayDelay, isHovered, nextSlide, total]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") prevSlide();
      if (event.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? 0;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const distance = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(distance) > 45) {
      if (distance < 0) nextSlide();
      else prevSlide();
    }
  };

  if (!items.length) return null;

  return (
    <section
      id={id}
      className={`coverflow-carousel ${isLight ? "coverflow-carousel--light" : "coverflow-carousel--dark"} ${className}`}
      aria-label={sectionLabel || "Coverflow carousel"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="coverflow-ambient" aria-hidden="true">
        <img src={items[currentIndex]?.img} alt="" />
      </div>

      <div className="coverflow-inner">
        {sectionLabel ? (
          <div className="coverflow-eyebrow" aria-hidden="true">
            <span className="coverflow-eyebrow-line" />
            <span>{sectionLabel}</span>
            <span className="coverflow-eyebrow-line" />
          </div>
        ) : null}

        <div className="coverflow-stage" style={{ perspective: "1400px" }}>
          {items.map((item, index) => {
            const offset = (index - currentIndex + total) % total;
            const signedOffset = offset <= total / 2 ? offset : offset - total;
            const isCenter = offset === 0;
            const distance = Math.abs(signedOffset);
            const direction = signedOffset < 0 ? -1 : 1;
            const sideShift = distance === 1 ? 64 : 94;
            const cardTransform = isCenter
              ? "translateX(0px) scale(1) rotateY(0deg)"
              : `translateX(${direction * sideShift}%) rotateY(${direction * (distance === 1 ? 24 : 38)}deg) scale(${distance === 1 ? 0.84 : 0.68})`;
            const cardOpacity = isCenter ? 1 : distance === 1 ? 0.72 : 0.34;
            const cardFilter = isLight
              ? isCenter
                ? "brightness(1) saturate(1)"
                : `brightness(${distance === 1 ? 0.92 : 0.82}) saturate(0.86)`
              : isCenter
                ? "brightness(1)"
                : `brightness(${distance === 1 ? 0.72 : 0.52}) saturate(0.82)`;

            return (
              <article
                key={`${item.titleLine1}-${index}`}
                className={`coverflow-card ${isCenter ? "is-center" : ""}`}
                style={{ transform: cardTransform, opacity: cardOpacity, filter: cardFilter, zIndex: isCenter ? 30 : 30 - distance }}
                onClick={() => !isCenter && goToSlide(index)}
                onKeyDown={(event) => {
                  if (!isCenter && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    goToSlide(index);
                  }
                }}
                role={isCenter ? undefined : "button"}
                tabIndex={isCenter ? -1 : 0}
                aria-label={isCenter ? undefined : `Show ${item.titleLine1}`}
              >
                <img className="coverflow-card-image" src={item.img} alt={item.titleLine1} />
                <div className="coverflow-card-shade" aria-hidden="true" />
                <div className="coverflow-card-copy">
                  <span className="coverflow-card-tag">{item.tag}</span>
                  <div>
                    <h3>{item.titleLine1}</h3>
                    {item.titleLine2 ? <span>{item.titleLine2}</span> : null}
                    {item.desc ? <p>{item.desc}</p> : null}
                    {item.ctaText ? (
                      <a
                        href={item.ctaUrl || "#"}
                        onClick={(event) => {
                          if (onCtaClick) {
                            event.preventDefault();
                            onCtaClick(item);
                          }
                        }}
                      >
                        {item.ctaText}
                        <ArrowRightIcon />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}

          <button className="coverflow-arrow coverflow-arrow--prev" type="button" onClick={prevSlide} aria-label="Previous slide">
            <ChevronLeftIcon />
          </button>
          <button className="coverflow-arrow coverflow-arrow--next" type="button" onClick={nextSlide} aria-label="Next slide">
            <ChevronRightIcon />
          </button>
        </div>

        <div className="coverflow-dots" aria-label="Choose slide">
          {items.map((item, index) => (
            <button
              key={`${item.titleLine1}-dot`}
              type="button"
              className={index === currentIndex ? "is-active" : ""}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? "true" : undefined}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Showing {items[currentIndex]?.titleLine1}</p>
      </div>
    </section>
  );
}

export const Component = CoverFlowCarousel;
export default CoverFlowCarousel;
