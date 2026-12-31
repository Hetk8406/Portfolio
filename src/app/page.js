"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Download,
  Github,
  Linkedin,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import HeroEditorial from '../components/home/HeroEditorial';
import SelectedWork from '../components/home/SelectedWork';
import { resumeData } from '../data/resumeData';
import { caseStudies } from '../data/caseStudies';

const HOW_I_BUILD_PRINCIPLES = [
  {
    index: '01',
    title: 'Problem Framing',
    description:
      'Start by defining the prediction target, constraints, and real-world inputs before choosing an algorithm or stack.',
  },
  {
    index: '02',
    title: 'Data Preparation',
    description:
      'Inspect distributions, clean noisy records, and engineer domain-grounded features in Python, Pandas, and NumPy.',
  },
  {
    index: '03',
    title: 'Modeling & Evaluation',
    description:
      'Benchmark baseline models against stronger learners like XGBoost or MobileNetV2, using SHAP and clear metrics.',
  },
  {
    index: '04',
    title: 'Practical Deployment',
    description:
      'Expose trained models and analytics through FastAPI, Flask, Streamlit, or full-stack React and Node.js interfaces.',
  },
];

export default function Home() {
  const { personal, contact, education, experience } = resumeData;
  const primaryEdu = education[0];
  const latestExp = experience[0];

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  // Group all 12 projects by actual filterCategory for Projects by Area
  const projectsByArea = useMemo(() => {
    const order = [
      'Machine Learning Engineering',
      'Data Science',
      'AI',
      'Web Apps',
      'Mobile Apps',
    ];
    const groups = new Map();
    for (const study of caseStudies) {
      const cat = study.filterCategory || study.category || 'Other';
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(study);
    }
    return order
      .filter((name) => groups.has(name))
      .map((name) => ({ name, projects: groups.get(name) }));
  }, []);

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#EDEAE0]">
      <Navigation />

      {/* Editorial Hero */}
      <HeroEditorial />

      {/* Selected Work (5 Primary Resume Projects) */}
      <div id="home-work">
        <SelectedWork />
      </div>

      {/* A. Now — Concise Editorial Status Strip */}
      <section
        aria-labelledby="now-heading"
        className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-14 md:px-10 md:py-16 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C4933E]" />
                <h2 id="now-heading" className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#C4933E]">
                  Now
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-9">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.48)]">
                  Studying
                </span>
                <p className="mt-1.5 font-sans text-[14.5px] leading-[1.55] text-[#EDEAE0]">
                  {primaryEdu?.degree}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-[rgba(237,234,224,0.5)]">
                  {primaryEdu?.period}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.48)]">
                  Recent Experience
                </span>
                <p className="mt-1.5 font-sans text-[14.5px] leading-[1.55] text-[#EDEAE0]">
                  {latestExp?.role}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-[rgba(237,234,224,0.5)]">
                  {latestExp?.company} · Completed ({latestExp?.period})
                </p>
              </div>

              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.48)]">
                  Focus
                </span>
                <p className="mt-1.5 font-sans text-[14.5px] leading-[1.55] text-[#EDEAE0]">
                  AI/ML applications, predictive models &amp; data-driven systems
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-[rgba(237,234,224,0.5)]">
                  {personal.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Projects by Area — Structured Editorial Index */}
      <section
        aria-labelledby="areas-heading"
        className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-24 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(237,234,224,0.12)] pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
                Domain Index · {caseStudies.length} Case Studies
              </span>
              <h2
                id="areas-heading"
                className="mt-2 font-serif text-[clamp(30px,4vw,44px)] font-light tracking-[-0.025em] text-[#EDEAE0]"
              >
                Projects by Area
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.72)] no-underline transition-colors hover:text-[#C4933E]"
            >
              <span>Browse Full Archive</span>
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="divide-y divide-[rgba(237,234,224,0.08)]">
            {projectsByArea.map((area) => (
              <div
                key={area.name}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="flex items-baseline justify-between gap-3 md:col-span-4 md:justify-start">
                  <h3 className="font-serif text-[21px] font-normal text-[#EDEAE0]">
                    {area.name}
                  </h3>
                  <span className="font-mono text-[11px] text-[#C4933E]">
                    {String(area.projects.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-8">
                  {area.projects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1 font-sans text-[14px] text-[rgba(237,234,224,0.74)] no-underline underline-offset-4 transition-colors hover:text-[#C4933E] hover:underline"
                    >
                      <span>{proj.title}</span>
                      <ArrowUpRight size={12} className="text-[rgba(196,147,62,0.7)]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. How I Build — Concise Editorial Principles */}
      <section
        aria-labelledby="how-i-build-heading"
        className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-24 lg:px-12">
          <div className="max-w-[600px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
              Engineering Approach
            </span>
            <h2
              id="how-i-build-heading"
              className="mt-2 font-serif text-[clamp(30px,4vw,44px)] font-light tracking-[-0.025em] text-[#EDEAE0]"
            >
              How I Build
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[rgba(237,234,224,0.10)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_I_BUILD_PRINCIPLES.map((item) => (
              <div key={item.index} className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] tracking-[0.1em] text-[#C4933E]">
                  {item.index}
                </span>
                <h3 className="font-serif text-[20px] font-normal text-[#EDEAE0]">
                  {item.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.65] text-[rgba(237,234,224,0.68)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Ananta Duology — Editorial Literary Counterpoint */}
      <section
        aria-labelledby="ananta-heading"
        className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#13151B]/50"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
              Creative Writing · Two-Book Duology
            </span>
            <h2
              id="ananta-heading"
              className="mt-3 font-serif text-[clamp(30px,4vw,44px)] font-light leading-[1.08] tracking-[-0.025em] text-[#EDEAE0]"
            >
              The Ananta Duology
            </h2>
            <p className="mt-4 max-w-[54ch] font-serif text-[17px] font-light leading-[1.68] text-[rgba(237,234,224,0.78)]">
              Outside engineering, I write speculative fiction about memory,
              recursive loops, and entropy — a connected two-volume sci-fi arc:
              <span className="italic text-[#EDEAE0]"> The Infinite Cycle</span> and
              <span className="italic text-[#EDEAE0]"> The Unwritten Dark</span>.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/books"
                className="group inline-flex items-center gap-2 rounded-[4px] border border-[#C4933E] bg-transparent px-5 py-2.5 font-sans text-[13px] font-medium text-[#EDEAE0] no-underline transition-colors hover:bg-[#C4933E] hover:text-[#0C0D10]"
              >
                <span>Explore The Bookshelf</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.52)]">
                PDF Previews &amp; Downloads Available
              </span>
            </div>
          </div>

          {/* Dual Connected Covers */}
          <div className="lg:col-span-5">
            <Link
              href="/books"
              aria-label="Open The Ananta Duology bookshelf"
              className="group flex items-end justify-center gap-5 no-underline"
            >
              <div className="relative aspect-[2/3] w-[140px] overflow-hidden rounded-[4px] border border-[rgba(237,234,224,0.14)] bg-[#0C0D10] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:w-[165px]">
                <Image
                  src="/images/books/ananta-vol1.webp"
                  alt="Ananta: The Infinite Cycle book cover"
                  fill
                  sizes="(max-width: 640px) 140px, 165px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[2/3] w-[140px] translate-y-3 overflow-hidden rounded-[4px] border border-[rgba(237,234,224,0.14)] bg-[#0C0D10] transition-transform duration-500 ease-out group-hover:translate-y-1 sm:w-[165px]">
                <Image
                  src="/images/books/ananta-vol2.webp"
                  alt="Ananta: The Unwritten Dark book cover"
                  fill
                  sizes="(max-width: 640px) 140px, 165px"
                  className="object-cover"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* E. Closing Contact & Footer */}
      <footer id="contact" className="w-full bg-[#0C0D10]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-24 lg:px-12">
          <div className="max-w-[680px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
              Get in Touch
            </span>
            <h2 className="mt-3 font-serif text-[clamp(34px,5vw,56px)] font-light leading-[1.06] tracking-[-0.03em] text-[#EDEAE0]">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="mt-4 max-w-[52ch] font-sans text-[15.5px] leading-[1.7] text-[rgba(237,234,224,0.72)]">
              Open to AI/ML, Data Science, and software engineering
              opportunities or conversations around applied machine learning.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#EDEAE0] px-5 py-3 font-sans text-[13.5px] font-medium text-[#0C0D10] no-underline transition-colors hover:bg-[#C4933E]"
            >
              <span>{contact.email}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-[4px] border border-[rgba(237,234,224,0.18)] bg-transparent px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E]"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#C4933E]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={personal.resumePdf}
              download
              className="inline-flex items-center gap-2 rounded-[4px] border border-[rgba(237,234,224,0.18)] bg-transparent px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#EDEAE0] no-underline transition-colors hover:border-[#C4933E] hover:text-[#C4933E]"
            >
              <Download size={13} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[rgba(237,234,224,0.10)] pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-6 font-sans text-[13px] text-[rgba(237,234,224,0.68)]">
              <Link href="/" className="no-underline transition-colors hover:text-[#C4933E]">
                Home
              </Link>
              <Link href="/projects" className="no-underline transition-colors hover:text-[#C4933E]">
                Projects
              </Link>
              <Link href="/books" className="no-underline transition-colors hover:text-[#C4933E]">
                Books
              </Link>
              <Link href="/about" className="no-underline transition-colors hover:text-[#C4933E]">
                About
              </Link>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.62)] no-underline transition-colors hover:text-[#C4933E]"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.62)] no-underline transition-colors hover:text-[#C4933E]"
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.4)]">
            © {new Date().getFullYear()} {personal.name} · {personal.location}
          </p>
        </div>
      </footer>
    </div>
  );
}
