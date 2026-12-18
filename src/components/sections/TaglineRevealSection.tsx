"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";

interface TaglineRevealSectionProps {
  dict: Dictionary;
}

/**
 * B11 Mandatory Tagline Reveal section:
 * - Separate from the hero as its own visual moment.
 * - Words start muted (~30% opacity) and transition one by one in reading order
 *   on scroll using a single rAF-throttled scroll handler gated by IntersectionObserver.
 * - Immediately reveals full text color under prefers-reduced-motion.
 */
export function TaglineRevealSection({ dict }: TaglineRevealSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const words = useMemo(
    () => dict.taglineReveal.text.trim().split(/\s+/),
    [dict.taglineReveal.text]
  );

  const [activeCount, setActiveCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setReducedMotion(true);
      setActiveCount(words.length);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let isListening = false;

    const updateProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Start illuminating as the section enters the lower 85% of viewport
      // and complete by the time its top reaches 25% of viewport.
      const startY = vh * 0.85;
      const endY = vh * 0.25;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      const nextCount = Math.round(clamped * words.length);
      setActiveCount((prev) => (prev === nextCount ? prev : nextCount));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting);
        if (intersecting && !isListening) {
          isListening = true;
          updateProgress();
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll, { passive: true });
        } else if (!intersecting && isListening) {
          isListening = false;
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      },
      { rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (isListening) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [words.length]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tagline-reveal-heading"
      className="bg-[#131209] px-4 py-20 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex max-w-[680px] flex-col gap-6">
          <p className="caption-3 text-[#5EEAD4]">
            {dict.taglineReveal.eyebrow}
          </p>
          <h2 id="tagline-reveal-heading" className="heading-2 text-[#FFFFFF]">
            {words.map((word, index) => {
              const isActive = reducedMotion || index < activeCount;
              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "opacity-100" : "opacity-30"
                  }`}
                >
                  {word}
                  {index < words.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
