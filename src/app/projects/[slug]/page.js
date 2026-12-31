import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navigation from '../../../components/Navigation';
import ProjectScreenshot from '../../../components/bento/ProjectScreenshot';
import {
  caseStudies,
  getCaseStudyBySlug,
  getAdjacentCaseStudies,
} from '../../../data/caseStudies';
import { resumeData } from '../../../data/resumeData';

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found — Het Kikani',
    };
  }

  return {
    title: `${project.title} — Case Study | Het Kikani`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(slug);
  const projectNumber = String(project.order).padStart(2, '0');
  const totalCount = String(caseStudies.length).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#0C0D10]">
      <Navigation />

      <main className="w-full pt-[116px] pb-24">
        <article className="mx-auto max-w-[1040px] px-6 md:px-10">
          {/* Back Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.62)] no-underline transition-colors hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
            >
              <ArrowLeft
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span>Back to All Projects</span>
            </Link>
          </div>

          {/* A. Project Header */}
          <header className="border-b border-[rgba(237,234,224,0.12)] pb-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em]">
              <span className="text-[#C4933E]">
                Case Study {projectNumber} / {totalCount}
              </span>
              <span aria-hidden="true" className="text-[rgba(237,234,224,0.24)]">
                ·
              </span>
              <span className="text-[rgba(237,234,224,0.62)]">{project.category}</span>
              {project.period && (
                <>
                  <span aria-hidden="true" className="text-[rgba(237,234,224,0.24)]">
                    ·
                  </span>
                  <span className="text-[rgba(237,234,224,0.52)]">{project.period}</span>
                </>
              )}
            </div>

            <h1 className="mt-4 font-serif text-[clamp(36px,5.5vw,60px)] font-light leading-[1.04] tracking-[-0.03em] text-[#EDEAE0]">
              {project.title}
            </h1>

            <p className="mt-5 max-w-[65ch] font-sans text-[16.5px] leading-[1.7] text-[rgba(237,234,224,0.76)]">
              {project.summary}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-[4px] bg-[#EDEAE0] px-5 py-2.5 font-sans text-[13px] font-medium text-[#0C0D10] no-underline transition-colors hover:bg-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                >
                  <span>View Source Code</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[rgba(237,234,224,0.5)]">
                {project.stack?.slice(0, 4).join(' · ')}
              </span>
            </div>

            {/* Primary Genuine Screenshot */}
            <div className="mt-10 overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.12)] bg-[#13151B]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ProjectScreenshot
                  repoUrl={project.url}
                  imagePath={project.image}
                  alt={`${project.title} primary screenshot`}
                  fallbackTitle={project.title}
                  style={{
                    borderRadius: 0,
                    objectFit: project.fit || 'cover',
                    objectPosition: project.position || 'center',
                  }}
                />
              </div>
            </div>
          </header>

          {/* E. Verified Results Strip */}
          {project.results && project.results.length > 0 && (
            <section
              aria-label="Verified results and highlights"
              className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-10 sm:grid-cols-3"
            >
              {project.results.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="font-serif text-[clamp(24px,3vw,32px)] font-normal leading-tight text-[#C4933E]">
                    {item.value}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.62)]">
                    {item.label}
                  </span>
                </div>
              ))}
            </section>
          )}

          {/* B. The Problem */}
          <section
            aria-labelledby="problem-heading"
            className="grid grid-cols-1 gap-4 border-b border-[rgba(237,234,224,0.10)] py-12 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                01
              </span>
              <h2
                id="problem-heading"
                className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
              >
                The Problem
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[64ch] font-sans text-[15.5px] leading-[1.72] text-[rgba(237,234,224,0.78)]">
                {project.problem}
              </p>
            </div>
          </section>

          {/* C. The Approach */}
          <section
            aria-labelledby="approach-heading"
            className="grid grid-cols-1 gap-4 border-b border-[rgba(237,234,224,0.10)] py-12 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                02
              </span>
              <h2
                id="approach-heading"
                className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
              >
                The Approach
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="flex flex-col gap-3.5 border-l border-[rgba(196,147,62,0.35)] pl-5 font-sans text-[15px] leading-[1.68] text-[rgba(237,234,224,0.76)]">
                {project.approach.map((step, idx) => (
                  <li key={idx} className="list-none">
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* D. Implementation */}
          {project.implementationSections && project.implementationSections.length > 0 && (
            <section
              aria-labelledby="implementation-heading"
              className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.10)] py-12 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                  03
                </span>
                <h2
                  id="implementation-heading"
                  className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
                >
                  Implementation
                </h2>
              </div>
              <div className="flex flex-col gap-6 md:col-span-8">
                {project.implementationSections.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-6"
                  >
                    <h3 className="font-serif text-[19px] font-normal text-[#EDEAE0]">
                      {block.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14.5px] leading-[1.68] text-[rgba(237,234,224,0.72)]">
                      {block.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Additional Genuine Screenshots */}
          {project.galleryPaths && project.galleryPaths.length > 0 && (
            <section
              aria-labelledby="gallery-heading"
              className="border-b border-[rgba(237,234,224,0.10)] py-12"
            >
              <div className="mb-6">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                  04
                </span>
                <h2
                  id="gallery-heading"
                  className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
                >
                  Additional Views
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {project.galleryPaths.map((shotPath, idx) => (
                  <a
                    key={shotPath}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] transition-colors hover:border-[rgba(196,147,62,0.40)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <ProjectScreenshot
                        repoUrl={project.url}
                        imagePath={shotPath}
                        alt={`${project.title} screenshot ${idx + 2}`}
                        fallbackTitle={project.title}
                        style={{
                          borderRadius: 0,
                          objectFit: 'cover',
                          objectPosition: 'center',
                        }}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* F. Technologies */}
          {project.stack && project.stack.length > 0 && (
            <section
              aria-labelledby="technologies-heading"
              className="grid grid-cols-1 gap-4 border-b border-[rgba(237,234,224,0.12)] py-12 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                  Stack
                </span>
                <h2
                  id="technologies-heading"
                  className="mt-1 font-serif text-[24px] font-normal text-[#EDEAE0]"
                >
                  Technologies
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 md:col-span-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] border border-[rgba(237,234,224,0.14)] bg-[#13151B] px-3 py-1.5 font-mono text-[11.5px] text-[rgba(237,234,224,0.8)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* H. Previous / Next / Back Navigation */}
          <nav
            aria-label="Project case study navigation"
            className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2"
          >
            <div>
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="group flex flex-col gap-1.5 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-5 no-underline transition-colors hover:border-[rgba(196,147,62,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.52)]">
                    <ArrowLeft
                      size={12}
                      className="text-[#C4933E] transition-transform group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                    Previous Project
                  </span>
                  <span className="font-serif text-[20px] text-[#EDEAE0]">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="group flex flex-col gap-1.5 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-5 no-underline transition-colors hover:border-[rgba(196,147,62,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.52)]">
                    <ArrowLeft size={12} className="text-[#C4933E]" aria-hidden="true" />
                    Archive
                  </span>
                  <span className="font-serif text-[20px] text-[#EDEAE0]">
                    Back to All Projects
                  </span>
                </Link>
              )}
            </div>

            <div>
              {next ? (
                <Link
                  href={`/projects/${next.slug}`}
                  className="group flex flex-col items-end gap-1.5 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-5 text-right no-underline transition-colors hover:border-[rgba(196,147,62,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.52)]">
                    Next Project
                    <ArrowRight
                      size={12}
                      className="text-[#C4933E] transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-serif text-[20px] text-[#EDEAE0]">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="group flex flex-col items-end gap-1.5 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-5 text-right no-underline transition-colors hover:border-[rgba(196,147,62,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.52)]">
                    Archive
                    <ArrowRight size={12} className="text-[#C4933E]" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-[20px] text-[#EDEAE0]">
                    Back to All Projects
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>

      <footer className="border-t border-[rgba(237,234,224,0.10)] bg-[#0C0D10]">
        <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-4 px-6 py-10 sm:flex-row sm:items-center md:px-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.5)]">
            {resumeData.personal.name} · Case Study
          </div>
          <Link
            href="/projects"
            className="font-sans text-[13px] text-[rgba(237,234,224,0.72)] no-underline transition-colors hover:text-[#C4933E]"
          >
            Back to All Projects
          </Link>
        </div>
      </footer>
    </div>
  );
}
