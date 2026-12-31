import React from 'react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import AnantaShowcase from '../../components/AnantaShowcase';
import { resumeData } from '../../data/resumeData';

export const metadata = {
  title: 'The Bookshelf — Ananta Duology | Het Kikani',
  description:
    'The Ananta science-fiction duology by Het Kikani: Ananta: The Infinite Cycle and Ananta: The Unwritten Dark, with full PDF previews and downloads.',
};

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-[#0C0D10]">
      <Navigation />

      <main className="pt-[76px]">
        <AnantaShowcase isStandalonePage />
      </main>

      <footer className="border-t border-[rgba(237,234,224,0.10)] bg-[#0C0D10]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-10 sm:flex-row sm:items-center md:px-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.5)]">
            {resumeData.personal.name} · The Ananta Duology
          </div>
          <div className="flex flex-wrap items-center gap-6 font-sans text-[13px] text-[rgba(237,234,224,0.72)]">
            <Link href="/" className="no-underline transition-colors hover:text-[#C4933E]">
              Home
            </Link>
            <Link href="/projects" className="no-underline transition-colors hover:text-[#C4933E]">
              Projects
            </Link>
            <Link href="/about" className="no-underline transition-colors hover:text-[#C4933E]">
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
