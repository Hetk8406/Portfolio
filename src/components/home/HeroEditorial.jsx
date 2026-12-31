"use client";

import React, { useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Download, MapPin } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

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

export default function HeroEditorial() {
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const { personal, education, experience } = resumeData;
  const primaryEdu = education[0];
  const latestExp = experience[0];
  const nameParts = personal.name.split(' ');
  const firstName = nameParts[0] || personal.name;
  const lastName = nameParts.slice(1).join(' ');

  const handleScrollDown = () => {
    const target = document.getElementById('home-work');
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -88 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const reveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative w-full overflow-hidden border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-0px)] max-w-[1280px] flex-col justify-between px-6 pb-8 pt-[108px] md:px-10 md:pt-[124px] lg:px-12 lg:pb-10">
        {/* Main Asymmetric Editorial Composition */}
        <div className="my-auto grid grid-cols-1 items-center gap-12 py-8 md:py-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Editorial Typography & Positioning */}
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-7">
            {/* Subtle Location / Academic Status Eyebrow */}
            <motion.div
              {...reveal(0)}
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.58)]"
            >
              <span className="inline-flex items-center gap-1.5 text-[#EDEAE0]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C4933E]"
                />
                {personal.location}
              </span>
              <span aria-hidden="true" className="text-[rgba(237,234,224,0.24)]">
                /
              </span>
              <span>{primaryEdu?.degree ? 'B.Tech CSE (Data Science)' : 'Computer Science'}</span>
            </motion.div>

            {/* Monumental Name Heading */}
            <motion.h1
              {...reveal(0.06)}
              className="font-serif text-[clamp(48px,8vw,96px)] font-light leading-[0.95] tracking-[-0.035em] text-[#EDEAE0]"
            >
              {firstName}{' '}
              {lastName && (
                <span className="font-serif italic font-normal text-[#EDEAE0]">
                  {lastName}
                </span>
              )}
              <span className="text-[#C4933E]" aria-hidden="true">
                .
              </span>
            </motion.h1>

            {/* Positioning Line */}
            <motion.p
              {...reveal(0.12)}
              className="mt-5 font-sans text-[clamp(18px,2.2vw,24px)] font-normal tracking-[-0.01em] text-[#C4933E]"
            >
              {personal.headline}
            </motion.p>

            {/* Thin Editorial Rule */}
            <motion.div
              {...reveal(0.16)}
              aria-hidden="true"
              className="my-7 h-[1px] w-16 bg-[rgba(237,234,224,0.22)]"
            />

            {/* Resume-grounded Intro */}
            <motion.p
              {...reveal(0.2)}
              className="max-w-[54ch] font-sans text-[15.5px] leading-[1.7] text-[rgba(237,234,224,0.74)] md:text-[16.5px]"
            >
              I am a Computer Science student specializing in Data Science, building
              practical AI/ML applications, predictive models, and data-driven
              solutions. Skilled across Python, Machine Learning, Deep Learning, NLP,
              and Computer Vision — deploying models with Flask, FastAPI, and
              Streamlit.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              {...reveal(0.26)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-[4px] bg-[#EDEAE0] px-6 py-3 font-sans text-[13px] font-medium tracking-[0.02em] text-[#0C0D10] no-underline transition-colors duration-200 hover:bg-[#C4933E] hover:text-[#0C0D10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href={personal.resumePdf}
                download
                className="inline-flex items-center gap-2 rounded-[4px] border border-[rgba(237,234,224,0.20)] bg-transparent px-5 py-3 font-sans text-[13px] font-medium tracking-[0.02em] text-[#EDEAE0] no-underline transition-colors duration-200 hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
              >
                <span>View Resume</span>
                <Download size={14} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right: Naturally Integrated Editorial Portrait */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.985 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                })}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              {/* Restrained portrait frame — integrates cleanly with canvas */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.12)] bg-[#13151B]">
                <Image
                  src={personal.profileImage}
                  alt={personal.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover object-[center_18%] grayscale-[18%] contrast-[1.03]"
                />
                {/* Subtle bottom vignette to ground caption into canvas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0C0D10]/85 via-[#0C0D10]/25 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.82)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={11} className="text-[#C4933E]" aria-hidden="true" />
                    {personal.location}
                  </span>
                  <span className="text-[#C4933E]">23.02° N</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Transition Bar into Existing Homepage Content */}
        <motion.div
          {...reveal(0.32)}
          className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(237,234,224,0.08)] pt-5 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.55)]">
            {latestExp && (
              <>
                <span className="text-[#EDEAE0]">{latestExp.role}</span>
                <span aria-hidden="true" className="text-[rgba(237,234,224,0.22)]">
                  —
                </span>
                <span>{latestExp.company}</span>
                <span aria-hidden="true" className="hidden text-[rgba(237,234,224,0.22)] sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">{latestExp.period}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleScrollDown}
            className="group inline-flex items-center gap-2 bg-transparent font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.62)] transition-colors duration-200 hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              size={13}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
