"use client";

import React, { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectScreenshot from '../bento/ProjectScreenshot';

function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function ProjectFeature({ project, index }) {
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const isReversed = index % 2 === 1;
  const projectNumber = String(index + 1).padStart(2, '0');
  const overview = project.summary || project.highlights?.[0] || '';
  const approachPoints = (project.highlights || []).slice(0, 2);
  const metrics = project.metrics || [];
  const stack = (project.stack || project.tags || []).slice(0, 7);

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <motion.article
      {...motionProps}
      aria-labelledby={`project-title-${project.slug}`}
      className="group grid grid-cols-1 items-center gap-10 border-b border-[rgba(237,234,224,0.10)] py-14 first:pt-10 last:border-b-0 md:py-20 lg:grid-cols-12 lg:gap-14"
    >
      {/* Visual Evidence Column */}
      <div
        className={`lg:col-span-7 ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} source code on GitHub`}
          className="block overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.12)] bg-[#13151B] transition-colors duration-300 group-hover:border-[rgba(196,147,62,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#13151B]">
            <ProjectScreenshot
              repoUrl={project.url}
              imagePath={project.image}
              alt={`${project.title} screenshot`}
              fallbackTitle={project.title}
              style={{
                borderRadius: 0,
                objectFit: project.fit || 'cover',
                objectPosition: project.position || 'center',
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </a>

        {/* Subtle image caption */}
        <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.46)]">
          <span>{project.category}</span>
          <span>{project.period}</span>
        </div>
      </div>

      {/* Editorial Narrative Column */}
      <div
        className={`flex flex-col lg:col-span-5 ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {/* Index & Title */}
        <div className="mb-4 flex items-baseline gap-3.5">
          <span
            aria-hidden="true"
            className="font-serif text-[clamp(32px,4vw,44px)] font-light leading-none tracking-[-0.03em] text-[#C4933E]"
          >
            {projectNumber}
          </span>
          <span className="h-[1px] w-8 bg-[rgba(237,234,224,0.18)]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.52)]">
            {project.period}
          </span>
        </div>

        <h3
          id={`project-title-${project.slug}`}
          className="font-serif text-[clamp(26px,3vw,36px)] font-normal leading-[1.12] tracking-[-0.02em] text-[#EDEAE0]"
        >
          {project.title}
        </h3>

        {/* Overview */}
        <p className="mt-4 font-sans text-[15px] leading-[1.68] text-[rgba(237,234,224,0.74)]">
          {overview}
        </p>

        {/* Approach highlights */}
        {approachPoints.length > 0 && (
          <ul className="mt-5 flex flex-col gap-2 border-l border-[rgba(196,147,62,0.35)] pl-4 font-sans text-[13.5px] leading-[1.58] text-[rgba(237,234,224,0.68)]">
            {approachPoints.map((point, idx) => (
              <li key={idx} className="list-none">
                {point}
              </li>
            ))}
          </ul>
        )}

        {/* Verified Metrics */}
        {metrics.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#EDEAE0]">
            {metrics.map((metric, idx) => (
              <React.Fragment key={metric}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#C4933E]">
                    ·
                  </span>
                )}
                <span>{metric}</span>
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Concise Stack Line */}
        {stack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[3px] border border-[rgba(237,234,224,0.12)] px-2.5 py-1 font-mono text-[10.5px] text-[rgba(237,234,224,0.68)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Source Code Action */}
        {project.url && (
          <div className="mt-7">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 font-sans text-[13px] font-medium tracking-[0.02em] text-[#EDEAE0] no-underline transition-colors duration-200 hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
            >
              <span className="border-b border-[rgba(237,234,224,0.3)] pb-0.5 transition-colors group-hover/link:border-[#C4933E]">
                View Source Code
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-[#C4933E] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}
