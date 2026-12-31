import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, ArrowUpRight } from 'lucide-react';
import Navigation from '../../components/Navigation';
import CertificationsList from '../../components/about/CertificationsList';
import { resumeData } from '../../data/resumeData';

export const metadata = {
  title: 'About — Het Kikani',
  description:
    'Background, Rubixe AI & Data Analytics internship, education, technical skills, and verified certifications of Het Kikani.',
};

const SKILL_PROJECT_LINKS = [
  {
    skills: 'XGBoost & SHAP',
    projects: [
      { label: 'Customer Churn Predictor', href: '/projects/customer-churn-predictor' },
      { label: 'House Price Prediction', href: '/projects/house-price-prediction' },
    ],
  },
  {
    skills: 'MobileNetV2 & Computer Vision',
    projects: [
      { label: 'Sign Language Recognition', href: '/projects/sign-language-recognition' },
    ],
  },
  {
    skills: 'React.js, Node.js & MongoDB',
    projects: [
      { label: 'LegalPal', href: '/projects/legalpal' },
    ],
  },
  {
    skills: 'OLS, LSTM & VADER',
    projects: [
      { label: 'QuantCore', href: '/projects/quantcore' },
    ],
  },
];

export default function AboutPage() {
  const {
    personal,
    contact,
    experience,
    education,
    technicalSkills,
    certifications,
    additionalCertifications,
    languages,
  } = resumeData;

  return (
    <div className="min-h-screen bg-[#0C0D10]">
      <Navigation />

      <main className="w-full pt-[124px] pb-24">
        <div className="mx-auto max-w-[1120px] px-6 md:px-10">
          {/* 01 — Editorial Introduction */}
          <header className="grid grid-cols-1 items-start gap-10 border-b border-[rgba(237,234,224,0.12)] pb-16 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4933E]">
                Profile · {personal.location}
              </span>
              <h1 className="mt-3 font-serif text-[clamp(38px,5.5vw,60px)] font-light leading-[1.04] tracking-[-0.03em] text-[#EDEAE0]">
                Behind the Code
              </h1>
              <p className="mt-3 font-sans text-[17px] text-[#C4933E]">
                {personal.name} — {personal.headline}
              </p>

              <div className="mt-6 max-w-[60ch] space-y-4 font-sans text-[15.5px] leading-[1.72] text-[rgba(237,234,224,0.78)]">
                <p>
                  I am a Computer Science student specializing in Data Science in
                  Ahmedabad, focused on building practical AI/ML applications,
                  predictive models, and data-driven software systems.
                </p>
                <p>
                  My work spans Python, Machine Learning, Deep Learning, NLP, and
                  Computer Vision — taking models from raw data exploration and
                  feature engineering to usable applications with Flask, FastAPI,
                  and Streamlit, alongside full-stack web projects.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-[4px] bg-[#EDEAE0] px-5 py-2.5 font-sans text-[13px] font-medium text-[#0C0D10] no-underline transition-colors hover:bg-[#C4933E]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <a
                  href={personal.resumePdf}
                  download
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[rgba(237,234,224,0.18)] px-5 py-2.5 font-sans text-[13px] font-medium text-[#EDEAE0] no-underline transition-colors hover:border-[#C4933E] hover:text-[#C4933E]"
                >
                  <span>Download Resume</span>
                  <Download size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Restrained secondary portrait */}
            <div className="md:col-span-4">
              <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.12)] bg-[#13151B] md:ml-auto md:mr-0">
                <Image
                  src={personal.profileImage}
                  alt={personal.name}
                  fill
                  sizes="(max-width: 768px) 260px, 260px"
                  className="object-cover object-[center_18%] grayscale-[25%]"
                />
              </div>
            </div>
          </header>

          {/* 02 — Professional Experience */}
          <section
            aria-labelledby="experience-heading"
            className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-14 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                01
              </span>
              <h2
                id="experience-heading"
                className="mt-1 font-serif text-[26px] font-normal text-[#EDEAE0]"
              >
                Professional Experience
              </h2>
            </div>

            <div className="md:col-span-8">
              {experience.map((item) => (
                <article key={`${item.company}-${item.period}`}>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-[21px] font-normal text-[#EDEAE0]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C4933E]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[14px] text-[rgba(237,234,224,0.62)]">
                    {item.company} · {item.location}
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5 border-l border-[rgba(196,147,62,0.35)] pl-5 font-sans text-[14.5px] leading-[1.68] text-[rgba(237,234,224,0.76)]">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx} className="list-none">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 03 — Education */}
          <section
            aria-labelledby="education-heading"
            className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-14 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                02
              </span>
              <h2
                id="education-heading"
                className="mt-1 font-serif text-[26px] font-normal text-[#EDEAE0]"
              >
                Education
              </h2>
            </div>

            <div className="flex flex-col gap-8 md:col-span-8">
              {education.map((edu) => (
                <article
                  key={edu.degree}
                  className="border-b border-[rgba(237,234,224,0.08)] pb-7 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="font-serif text-[20px] font-normal text-[#EDEAE0]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C4933E]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-[14.5px] text-[rgba(237,234,224,0.7)]">
                    {edu.institution} · {edu.location}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 04 — Technical Skills */}
          <section
            aria-labelledby="skills-heading"
            className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-14 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                03
              </span>
              <h2
                id="skills-heading"
                className="mt-1 font-serif text-[26px] font-normal text-[#EDEAE0]"
              >
                Technical Skills
              </h2>
            </div>

            <div className="md:col-span-8">
              <div className="border-t border-[rgba(237,234,224,0.10)]">
                {technicalSkills.map((group) => (
                  <div
                    key={group.group}
                    className="grid grid-cols-1 gap-2 border-b border-[rgba(237,234,224,0.08)] py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.52)] sm:col-span-4">
                      {group.group}
                    </div>
                    <div className="font-sans text-[14.5px] text-[#EDEAE0] sm:col-span-8">
                      {group.items.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Project Evidence Connections */}
              <div className="mt-8">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.5)]">
                  Applied in Projects
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {SKILL_PROJECT_LINKS.map((entry) => (
                    <div
                      key={entry.skills}
                      className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[13.5px] text-[rgba(237,234,224,0.72)]"
                    >
                      <span className="text-[#EDEAE0]">{entry.skills}</span>
                      <span aria-hidden="true" className="text-[#C4933E]">
                        →
                      </span>
                      {entry.projects.map((proj, idx) => (
                        <React.Fragment key={proj.href}>
                          {idx > 0 && <span aria-hidden="true">/</span>}
                          <Link
                            href={proj.href}
                            className="text-[rgba(237,234,224,0.72)] underline decoration-[rgba(196,147,62,0.45)] underline-offset-4 transition-colors hover:text-[#C4933E]"
                          >
                            {proj.label}
                          </Link>
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 05 — Certifications (6 Verified Resume Items) */}
          <section
            aria-labelledby="certifications-heading"
            className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-14 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                04
              </span>
              <h2
                id="certifications-heading"
                className="mt-1 font-serif text-[26px] font-normal text-[#EDEAE0]"
              >
                Certifications
              </h2>
              <p className="mt-2 font-sans text-[13.5px] leading-[1.6] text-[rgba(237,234,224,0.58)]">
                Six certifications listed on the current resume, plus four
                additional completed certificates with image previews.
              </p>
            </div>

            <div className="md:col-span-8">
              <CertificationsList certifications={certifications} />

              {additionalCertifications && additionalCertifications.length > 0 && (
                <div className="mt-10">
                  <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[rgba(237,234,224,0.5)]">
                    Additional Certifications
                  </p>
                  <CertificationsList certifications={additionalCertifications} />
                </div>
              )}
            </div>
          </section>

          {/* 06 — Languages */}
          <section
            aria-labelledby="languages-heading"
            className="grid grid-cols-1 gap-6 border-b border-[rgba(237,234,224,0.12)] py-12 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#C4933E]">
                05
              </span>
              <h2
                id="languages-heading"
                className="mt-1 font-serif text-[26px] font-normal text-[#EDEAE0]"
              >
                Languages
              </h2>
            </div>
            <div className="flex items-center font-sans text-[15.5px] text-[#EDEAE0] md:col-span-8">
              {languages.join(' · ')}
            </div>
          </section>

          {/* 07 — Closing / Contact */}
          <section aria-labelledby="closing-heading" className="pt-14">
            <h2
              id="closing-heading"
              className="font-serif text-[clamp(26px,3.5vw,34px)] font-light text-[#EDEAE0]"
            >
              Interested in my work or want to collaborate?
            </h2>
            <p className="mt-3 max-w-[54ch] font-sans text-[15px] leading-[1.68] text-[rgba(237,234,224,0.72)]">
              Reach out directly by email, explore the project archive, or
              browse the creative side of my work in the Ananta duology.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 font-sans text-[14px]">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 text-[#C4933E] underline decoration-[rgba(196,147,62,0.45)] underline-offset-4 transition-colors hover:text-[#EDEAE0]"
              >
                <span>{contact.email}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[rgba(237,234,224,0.78)] no-underline transition-colors hover:text-[#C4933E]"
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[rgba(237,234,224,0.78)] no-underline transition-colors hover:text-[#C4933E]"
              >
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link
                href="/books"
                className="text-[rgba(237,234,224,0.78)] no-underline transition-colors hover:text-[#C4933E]"
              >
                The Bookshelf →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
