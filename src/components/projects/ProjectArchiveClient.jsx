"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Search, X } from 'lucide-react';
import { primaryProjects, archiveProjects } from '../../data/projectsData';
import ProjectScreenshot from '../bento/ProjectScreenshot';

const additionalArchiveRepos = archiveProjects.filter((repo) => !repo.isPrimaryResumeProject);

export default function ProjectArchiveClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const availableCategories = useMemo(() => {
    const counts = new Map();
    for (const repo of additionalArchiveRepos) {
      const cat = repo.filterCategory || 'Other';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return [
      { name: 'All', count: additionalArchiveRepos.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const [activeCategory, setActiveCategory] = useState(
    availableCategories.some((c) => c.name === initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArchiveRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return additionalArchiveRepos.filter((repo) => {
      const matchesCategory =
        activeCategory === 'All' || (repo.filterCategory || 'Other') === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        repo.name,
        repo.description,
        repo.summary,
        repo.filterCategory,
        ...(repo.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <main className="min-h-screen w-full bg-[#0C0D10] pt-[124px] pb-24">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        {/* Editorial Page Header */}
        <header className="border-b border-[rgba(237,234,224,0.12)] pb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
            Project Index · {primaryProjects.length} Featured · {additionalArchiveRepos.length} Experiments · {primaryProjects.length + additionalArchiveRepos.length} Case Studies
          </span>
          <h1 className="mt-3 font-serif text-[clamp(38px,6vw,68px)] font-light leading-[1.02] tracking-[-0.03em] text-[#EDEAE0]">
            The Work Archive
          </h1>
          <p className="mt-5 max-w-[62ch] font-sans text-[16px] leading-[1.7] text-[rgba(237,234,224,0.72)]">
            A collection of experiments, applications, and engineering projects
            across artificial intelligence, machine learning, data science, and
            full-stack development.
          </p>
        </header>

        {/* Section A — Featured Resume Case Studies (Compact Editorial List) */}
        <section aria-labelledby="featured-projects-heading" className="py-16 md:py-20">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
                Primary Case Studies
              </span>
              <h2
                id="featured-projects-heading"
                className="mt-2 font-serif text-[clamp(28px,3.5vw,38px)] font-light tracking-[-0.02em] text-[#EDEAE0]"
              >
                Featured Projects
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.5)]">
              01 — {String(primaryProjects.length).padStart(2, '0')}
            </p>
          </div>

          <div className="border-t border-[rgba(237,234,224,0.12)]">
            {primaryProjects.map((project, index) => (
              <article
                key={project.slug}
                className="group grid grid-cols-1 items-center gap-6 border-b border-[rgba(237,234,224,0.10)] py-8 transition-colors duration-200 hover:bg-[#13151B]/60 md:grid-cols-12 md:gap-8 md:px-4"
              >
                {/* Index & Period */}
                <div className="flex items-baseline gap-3 md:col-span-2 md:flex-col md:gap-1">
                  <span className="font-serif text-[28px] font-light leading-none text-[#C4933E]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[rgba(237,234,224,0.5)]">
                    {project.period}
                  </span>
                </div>

                {/* Title, Category & Summary */}
                <div className="md:col-span-5">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.52)]">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-serif text-[24px] font-normal leading-[1.15] tracking-[-0.015em] text-[#EDEAE0]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="no-underline transition-colors hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[rgba(237,234,224,0.7)]">
                    {project.summary}
                  </p>
                </div>

                {/* Compact Preview Thumbnail */}
                <div className="md:col-span-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Open ${project.title} case study`}
                    className="block overflow-hidden rounded-[4px] border border-[rgba(237,234,224,0.10)] bg-[#13151B]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <ProjectScreenshot
                        repoUrl={project.url}
                        imagePath={project.image}
                        alt={`${project.title} preview`}
                        fallbackTitle={project.title}
                        style={{
                          borderRadius: 0,
                          objectFit: project.fit || 'cover',
                          objectPosition: project.position || 'center',
                        }}
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                </div>

                {/* CTA */}
                <div className="flex md:col-span-2 md:justify-end">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group/cta inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#EDEAE0] no-underline transition-colors hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
                  >
                    <span className="border-b border-[rgba(237,234,224,0.28)] pb-0.5 group-hover/cta:border-[#C4933E]">
                      Explore Case Study
                    </span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="text-[#C4933E] transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section B — Additional GitHub Repositories */}
        <section
          aria-labelledby="more-experiments-heading"
          className="border-t border-[rgba(237,234,224,0.12)] pt-16 md:pt-20"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[540px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
                GitHub Archive
              </span>
              <h2
                id="more-experiments-heading"
                className="mt-2 font-serif text-[clamp(28px,3.5vw,38px)] font-light tracking-[-0.02em] text-[#EDEAE0]"
              >
                More Experiments
              </h2>
              <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[rgba(237,234,224,0.68)]">
                Additional repositories from GitHub across data science,
                computer vision, and mobile development.
              </p>
            </div>

            {/* Minimal Search Control */}
            <div className="relative w-full lg:w-[280px]">
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(237,234,224,0.45)]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories..."
                aria-label="Search archive repositories"
                className="w-full rounded-[4px] border border-[rgba(237,234,224,0.14)] bg-[#13151B] py-2 pl-9 pr-9 font-sans text-[13px] text-[#EDEAE0] placeholder:text-[rgba(237,234,224,0.42)] focus:border-[#C4933E] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[rgba(237,234,224,0.5)] hover:text-[#EDEAE0]"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Underline Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter archive repositories by category"
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-[rgba(237,234,224,0.10)]"
          >
            {availableCategories.map((category) => {
              const active = activeCategory === category.name;
              return (
                <button
                  key={category.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.name)}
                  className={`relative pb-3 font-sans text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E] ${
                    active
                      ? 'text-[#EDEAE0]'
                      : 'text-[rgba(237,234,224,0.55)] hover:text-[#EDEAE0]'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-[rgba(237,234,224,0.45)]">
                    {category.count}
                  </span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#C4933E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Filtered Archive Grid or Empty State */}
          {filteredArchiveRepos.length === 0 ? (
            <div className="mt-12 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] px-6 py-12 text-center">
              <p className="font-serif text-[20px] text-[#EDEAE0]">
                No matching repositories found.
              </p>
              <p className="mt-2 font-sans text-[14px] text-[rgba(237,234,224,0.62)]">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-[#C4933E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#EDEAE0] transition-colors hover:bg-[#C4933E] hover:text-[#0C0D10]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredArchiveRepos.map((repo) => (
                <article
                  key={repo.name}
                  className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] transition-colors duration-200 hover:border-[rgba(196,147,62,0.40)]"
                >
                  <div>
                    <Link
                      href={`/projects/${repo.slug}`}
                      aria-label={`Open ${repo.name} case study`}
                      className="block overflow-hidden border-b border-[rgba(237,234,224,0.08)] bg-[#0C0D10]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <ProjectScreenshot
                          repoUrl={repo.url}
                          imagePath={repo.image}
                          alt={`${repo.name} screenshot`}
                          fallbackTitle={repo.name}
                          style={{
                            borderRadius: 0,
                            objectFit: repo.fit || 'cover',
                            objectPosition: repo.position || 'center',
                          }}
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>

                    <div className="p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C4933E]">
                        {repo.filterCategory || repo.category}
                      </span>
                      <h3 className="mt-1.5 font-serif text-[22px] font-normal leading-[1.2] text-[#EDEAE0]">
                        <Link
                          href={`/projects/${repo.slug}`}
                          className="no-underline transition-colors hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
                        >
                          {repo.name}
                        </Link>
                      </h3>
                      <p className="mt-2.5 font-sans text-[14px] leading-[1.62] text-[rgba(237,234,224,0.7)]">
                        {repo.description || repo.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 px-6 pb-6 pt-2">
                    {repo.tags && repo.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {repo.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[3px] border border-[rgba(237,234,224,0.10)] px-2 py-0.5 font-mono text-[10px] text-[rgba(237,234,224,0.62)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <Link
                      href={`/projects/${repo.slug}`}
                      className="group/cta inline-flex items-center gap-1.5 border-t border-[rgba(237,234,224,0.08)] pt-4 font-sans text-[13px] font-medium text-[#EDEAE0] no-underline transition-colors hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                    >
                      <span>Explore Case Study</span>
                      <ArrowRight
                        size={14}
                        className="text-[#C4933E] transition-transform duration-200 group-hover/cta:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
