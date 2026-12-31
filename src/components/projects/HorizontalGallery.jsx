"use client";

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectScreenshot from '../bento/ProjectScreenshot';

/**
 * Accessible horizontal scrolling screenshot gallery for project case studies.
 * Supports mouse buttons, trackpad horizontal scroll, touch swipe, and keyboard scrolling.
 */
export default function HorizontalGallery({ title, repoUrl, images = [] }) {
  const scrollerRef = useRef(null);

  if (!images || images.length === 0) return null;

  const scrollByAmount = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="gallery-heading"
      className="border-b border-[rgba(237,234,224,0.10)] py-12"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
            04
          </span>
          <h2
            id="gallery-heading"
            className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
          >
            Additional Views
          </h2>
          <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.5)]">
            {images.length} {images.length === 1 ? 'screenshot' : 'screenshots'} · Scroll horizontally to explore →
          </p>
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('prev')}
              aria-label="Scroll screenshots left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.16)] bg-transparent text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('next')}
              aria-label="Scroll screenshots right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.16)] bg-transparent text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal Scrolling Track */}
      <div
        ref={scrollerRef}
        tabIndex={0}
        role="region"
        aria-label={`${title} additional screenshots gallery`}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
        style={{
          scrollbarWidth: 'thin',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {images.map((shotPath, idx) => (
          <a
            key={shotPath}
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${title} screenshot ${idx + 2} on GitHub`}
            className="group w-[86%] shrink-0 snap-start overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.12)] bg-[#13151B] transition-colors hover:border-[rgba(196,147,62,0.45)] sm:w-[70%] md:w-[58%]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0D10]">
              <ProjectScreenshot
                repoUrl={repoUrl}
                imagePath={shotPath}
                alt={`${title} screenshot ${idx + 2}`}
                fallbackTitle={title}
                style={{
                  borderRadius: 0,
                  objectFit: 'contain',
                  objectPosition: 'center',
                }}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[rgba(237,234,224,0.08)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.52)]">
              <span>View {String(idx + 2).padStart(2, '0')}</span>
              <span>{String(idx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
