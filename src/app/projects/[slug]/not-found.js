import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../../../components/Navigation';

export default function ProjectNotFound() {
  return (
    <div className="min-h-screen bg-[#0C0D10]">
      <Navigation />
      <main className="mx-auto flex min-h-[75vh] max-w-[720px] flex-col items-center justify-center px-6 pt-[96px] text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
          404 · Case Study Not Found
        </span>
        <h1 className="mt-4 font-serif text-[clamp(32px,5vw,48px)] font-light text-[#EDEAE0]">
          Project Not Found
        </h1>
        <p className="mt-4 font-sans text-[15px] leading-[1.68] text-[rgba(237,234,224,0.7)]">
          This case study does not exist. Explore the five primary case studies
          and additional GitHub repositories in the Work Archive.
        </p>
        <Link
          href="/projects"
          className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-[#EDEAE0] px-5 py-2.5 font-sans text-[13px] font-medium text-[#0C0D10] no-underline transition-colors hover:bg-[#C4933E]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>
      </main>
    </div>
  );
}
