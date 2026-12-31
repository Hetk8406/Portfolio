"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { primaryProjects, archiveProjects } from '../../data/projectsData';
import ProjectFeature from './ProjectFeature';

export default function SelectedWork() {
  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(237,234,224,0.12)] pb-10 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
              Featured Projects · 01 — {String(primaryProjects.length).padStart(2, '0')}
            </span>
            <h2
              id="selected-work-heading"
              className="mt-3 font-serif text-[clamp(34px,5vw,56px)] font-light leading-[1.04] tracking-[-0.03em] text-[#EDEAE0]"
            >
              Selected Work
            </h2>
            <p className="mt-4 font-sans text-[15.5px] leading-[1.65] text-[rgba(237,234,224,0.72)]">
              A collection of projects exploring machine learning, artificial
              intelligence, data-driven systems, and full-stack engineering.
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.75)] no-underline transition-colors duration-200 hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
          >
            <span>View Full Archive ({archiveProjects.length})</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Five Alternating Primary Resume Projects */}
        <div>
          {primaryProjects.map((project, index) => (
            <ProjectFeature
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
