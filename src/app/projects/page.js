import React, { Suspense } from 'react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import ProjectArchiveClient from '../../components/projects/ProjectArchiveClient';
import { resumeData } from '../../data/resumeData';

export const metadata = {
  title: 'The Work Archive — Het Kikani',
  description:
    'A curated archive of machine learning, AI, data science, and full-stack software projects built by Het Kikani.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#0C0D10]">
      <Navigation />

      <Suspense
        fallback={
          <div className="min-h-screen bg-[#0C0D10] pt-[140px] text-center font-mono text-[12px] text-[rgba(237,234,224,0.5)]">
            Loading archive...
          </div>
        }
      >
        <ProjectArchiveClient />
      </Suspense>

      <footer className="border-t border-[rgba(237,234,224,0.10)] bg-[#0C0D10]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 py-10 sm:flex-row sm:items-center md:px-10 lg:px-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.5)]">
            {resumeData.personal.name} · {resumeData.personal.location}
          </div>
          <div className="flex flex-wrap items-center gap-6 font-sans text-[13px] text-[rgba(237,234,224,0.72)]">
            <Link href="/" className="no-underline transition-colors hover:text-[#C4933E]">
              Home
            </Link>
            <a
              href={resumeData.contact.github}
              target="_blank"
              rel="noreferrer"
              className="no-underline transition-colors hover:text-[#C4933E]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="no-underline transition-colors hover:text-[#C4933E]"
            >
              Email
            </a>
            <a
              href={resumeData.personal.resumePdf}
              download
              className="no-underline transition-colors hover:text-[#C4933E]"
            >
              Resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
