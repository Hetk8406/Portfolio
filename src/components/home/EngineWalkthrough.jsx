"use client";

import React, { useState, useRef, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

const ENGINE_STAGES = [
  {
    number: '01',
    label: 'Data',
    role: 'Acquisition & Framing',
    description:
      'Collect and understand the available data — verifying schemas, sources, class balance, and what a useful prediction actually looks like for the problem.',
    output: 'Raw dataset inventory & problem definition',
  },
  {
    number: '02',
    label: 'Explore',
    role: 'Analysis & Patterns',
    description:
      'Perform exploratory data analysis to inspect distributions, detect anomalies or leakage risks, and surface the relationships that matter most.',
    output: 'Summary statistics, correlations & diagnostic plots',
  },
  {
    number: '03',
    label: 'Prepare',
    role: 'Cleaning & Feature Engineering',
    description:
      'Clean noisy records, handle missing values, encode categorical fields, and engineer domain-relevant features tailored to the modeling objective.',
    output: 'Reproducible preprocessing pipeline & feature matrix',
  },
  {
    number: '04',
    label: 'Model',
    role: 'Training & Iteration',
    description:
      'Experiment with appropriate machine learning or deep learning models, starting from clear baselines before tuning stronger architectures.',
    output: 'Trained baseline & candidate models',
  },
  {
    number: '05',
    label: 'Evaluate',
    role: 'Validation & Interpretation',
    description:
      'Compare results using suitable evaluation metrics and inspect error modes or feature attributions to understand why the model makes each prediction.',
    output: 'Validation metrics, comparisons & explainability insights',
  },
  {
    number: '06',
    label: 'Deploy',
    role: 'Serving & Interface',
    description:
      'Make the solution accessible through a clean API or interactive web application so predictions can be tested and used outside a notebook.',
    output: 'REST API endpoint or interactive dashboard',
  },
];

export default function EngineWalkthrough() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const activeStage = ENGINE_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / ENGINE_STAGES.length) * 100;

  const focusTab = (index) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((index + 1) % ENGINE_STAGES.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((index - 1 + ENGINE_STAGES.length) % ENGINE_STAGES.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(ENGINE_STAGES.length - 1);
    }
  };

  return (
    <section
      id="inside-the-engine"
      aria-labelledby="engine-heading"
      className="w-full border-b border-[rgba(237,234,224,0.10)] bg-[#0C0D10]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        {/* Section Header */}
        <div className="max-w-[680px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
            Workflow Lifecycle
          </span>
          <h2
            id="engine-heading"
            className="mt-3 font-serif text-[clamp(32px,4.5vw,48px)] font-light leading-[1.06] tracking-[-0.03em] text-[#EDEAE0]"
          >
            Inside the Engine
          </h2>
          <p className="mt-4 font-sans text-[15.5px] leading-[1.65] text-[rgba(237,234,224,0.72)]">
            A general view of how raw data becomes a usable intelligent
            application. Individual projects emphasize different stages depending
            on the problem.
          </p>
        </div>

        {/* Six-Stage Interactive Sequence */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label="AI and ML project lifecycle stages"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {ENGINE_STAGES.map((stage, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={stage.number}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`engine-tab-${stage.number}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`engine-panel-${stage.number}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`flex flex-col items-start rounded-[4px] border px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E] ${
                    isSelected
                      ? 'border-[#C4933E] bg-[#13151B] text-[#EDEAE0]'
                      : 'border-[rgba(237,234,224,0.10)] bg-transparent text-[rgba(237,234,224,0.62)] hover:border-[rgba(237,234,224,0.24)] hover:text-[#EDEAE0]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tracking-[0.08em] ${
                      isSelected ? 'text-[#C4933E]' : 'text-[rgba(237,234,224,0.45)]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-1 font-sans text-[13.5px] font-medium">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress Indicator */}
          <div
            aria-hidden="true"
            className="mt-5 h-[2px] w-full overflow-hidden bg-[rgba(237,234,224,0.10)]"
          >
            <div
              className="h-full bg-[#C4933E] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Active Stage Explanation Panel */}
          <div className="mt-8 rounded-[6px] border border-[rgba(237,234,224,0.10)] bg-[#13151B] p-7 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.number}
                id={`engine-panel-${activeStage.number}`}
                role="tabpanel"
                aria-labelledby={`engine-tab-${activeStage.number}`}
                {...(shouldReduceMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 8 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -6 },
                      transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                    })}
                className="grid grid-cols-1 items-start gap-8 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#C4933E]">
                    <span>Stage {activeStage.number} / 06</span>
                    <span aria-hidden="true" className="text-[rgba(237,234,224,0.25)]">
                      ·
                    </span>
                    <span className="text-[rgba(237,234,224,0.58)]">
                      {activeStage.role}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.1] tracking-[-0.02em] text-[#EDEAE0]">
                    {activeStage.label}
                  </h3>
                </div>

                <div className="flex flex-col justify-between gap-6 md:col-span-7">
                  <p className="font-sans text-[15.5px] leading-[1.7] text-[rgba(237,234,224,0.78)]">
                    {activeStage.description}
                  </p>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(237,234,224,0.10)] pt-5 sm:flex-row sm:items-center">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.45)]">
                        Typical Output
                      </span>
                      <span className="mt-1 block font-sans text-[13.5px] text-[#EDEAE0]">
                        {activeStage.output}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (prev) => (prev - 1 + ENGINE_STAGES.length) % ENGINE_STAGES.length
                          )
                        }
                        aria-label="Previous stage"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.16)] bg-transparent text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev + 1) % ENGINE_STAGES.length)
                        }
                        aria-label="Next stage"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.16)] bg-transparent text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
                      >
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
