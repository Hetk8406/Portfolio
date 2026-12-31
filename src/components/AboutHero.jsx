import React from 'react';
import { Github, Linkedin, Twitter, Mail, Download, ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import BentoGrid from './bento/BentoGrid';
import BentoCard from './bento/BentoCard';

const AboutHero = ({ userData, isSummary }) => {
  const personalInfo = userData?.personalInfo || {};
  const socialLinks = personalInfo?.socialLinks || {};
  const primaryEdu = userData?.linkedin?.education?.[0] || {};
  const languagesSpoken = personalInfo?.languages || [];

  return (
    <section style={{ padding: '40px 0 30px 0', position: 'relative', background: 'var(--bg-dark-950)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        <BentoGrid>
          {/* Left Bento Tile: Biography & Academic Focus */}
          <BentoCard
            span={{
              cols: { desktop: 6, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="lg"
            className="flex flex-col justify-between"
          >
            <div>
              {/* Small-Caps Kicker */}
              <span className="section-tag" style={{ marginBottom: '12px', display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span>{personalInfo.location || 'Ahmedabad, India'}</span>
                <span style={{ opacity: 0.45 }}>•</span>
                <span style={{ color: 'var(--color-accent, #B8862F)' }}>
                  {personalInfo.headline || 'Aspiring AI/ML Engineer | Data Science'}
                </span>
              </span>

              {/* Main Heading */}
              <h1
                className="font-heading"
                style={{
                  fontSize: 'clamp(30px, 4vw, 40px)',
                  lineHeight: '1.15',
                  fontWeight: '600',
                  letterSpacing: '-0.02em',
                  marginBottom: '16px',
                  color: 'var(--color-text, #EDEAE0)'
                }}
              >
                Behind the Code
              </h1>

              {/* Status Pill (No // pseudo-code, plain small-caps) */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  background: 'var(--color-raised, #242838)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  color: 'var(--color-accent, #B8862F)',
                  marginBottom: '20px'
                }}
              >
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase'
                  }}
                >
                  {personalInfo.headline || 'Aspiring AI/ML Engineer | Data Science'}
                </span>
              </div>

              {/* Bio Paragraph */}
              <p
                className="font-sans"
                style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))',
                  maxWidth: '560px',
                  fontWeight: '300',
                  marginBottom: '24px'
                }}
              >
                I&apos;m Het, a B.Tech student in Computer Science (Data Science) in Ahmedabad. I interned at Rubixe (AI &amp; Data Analytics, Apr - Dec 2026) and build machine learning projects end to end, from churn prediction on 1M+ transactions to a sign language recogniser with 99.73% test accuracy, plus full-stack tools like{' '}
                <a
                  href="https://github.com/Hetk8406/QuantCore"
                  target="_blank"
                  rel="noreferrer"
                  className="about-bio-link"
                >
                  QuantCore
                </a>
                {' '}and{' '}
                <a
                  href="https://github.com/Hetk8406/LegalPal"
                  target="_blank"
                  rel="noreferrer"
                  className="about-bio-link"
                >
                  LegalPal
                </a>
                . I also write the Ananta duology, two sci-fi novels about memory, loops and entropy.
              </p>

              {/* Academic & Location Grounding (No fake employment/years claims) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '12px',
                  marginBottom: '28px'
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    background: 'var(--color-raised, #242838)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '10px',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '4px'
                    }}
                  >
                    Degree Program
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--color-text, #EDEAE0)' }}>
                    {primaryEdu.degree || 'B.Tech in Computer Science and Engineering (Data Science)'}
                  </span>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    background: 'var(--color-raised, #242838)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '10px',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '4px'
                    }}
                  >
                    Institution
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--color-text, #EDEAE0)' }}>
                    {primaryEdu.institution || 'SAL College of Engineering / Gujarat Technological University'}
                  </span>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    background: 'var(--color-raised, #242838)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '10px',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '4px'
                    }}
                  >
                    Location
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--color-text, #EDEAE0)' }}>
                    {personalInfo.location || 'Ahmedabad, India'}
                  </span>
                </div>

                {languagesSpoken.length > 0 && (
                  <div
                    style={{
                      padding: '12px 14px',
                      background: 'var(--color-raised, #242838)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '10px',
                        color: 'var(--color-secondary, #5B7B9A)',
                        letterSpacing: '0.08em',
                        fontVariantCaps: 'all-small-caps',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '4px'
                      }}
                    >
                      Languages
                    </span>
                    <span style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--color-text, #EDEAE0)' }}>
                      {languagesSpoken.join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* CTAs and Social Links */}
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                <Link
                  href="/projects"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'var(--color-text, #EDEAE0)',
                    color: 'var(--color-base, #13151C)',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '13px',
                    textDecoration: 'none',
                    transition: 'opacity 0.2s'
                  }}
                >
                  Explore Projects <ArrowRight size={14} />
                </Link>

                <a
                  href="/Het_Kikani_Resume.pdf"
                  download
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'transparent',
                    color: 'var(--color-text, #EDEAE0)',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    fontWeight: 500,
                    fontSize: '13px',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s, background 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)';
                    e.currentTarget.style.background = 'var(--color-raised, #242838)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  Resume <Download size={13} />
                </a>
              </div>

              {/* Social Row */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    style={socialLinkStyle}
                    aria-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={socialLinkStyle}
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                {socialLinks.twitter && (
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    style={socialLinkStyle}
                    aria-label="Twitter"
                  >
                    <Twitter size={16} />
                  </a>
                )}
                <a
                  href="mailto:hetkikani880@gmail.com"
                  style={socialLinkStyle}
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </BentoCard>

          {/* Right Bento Tile: Technical Project Architecture — LegalPal (Grounded in repo README) */}
          <BentoCard
            span={{
              cols: { desktop: 6, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="lg"
            className="flex flex-col justify-between"
          >
            <div>
              {/* Header with Project Link */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--color-accent, #B8862F)',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase'
                  }}
                >
                  Project Architecture — LegalPal
                </span>
                <a
                  href="https://github.com/Hetk8406/LegalPal"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '11px',
                    color: 'var(--color-secondary, #5B7B9A)',
                    textDecoration: 'none'
                  }}
                >
                  Repo <ExternalLink size={12} />
                </a>
              </div>

              <h2
                className="font-heading"
                style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--color-text, #EDEAE0)',
                  marginBottom: '6px'
                }}
              >
                AI Legal Companion Platform
              </h2>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '1.5',
                  color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))',
                  marginBottom: '18px'
                }}
              >
                Full-stack legal tech ecosystem providing AI consultation, document risk assessment, IPC statutory search, and virtual courtroom simulations.
              </p>

              {/* Monorepo Architecture Modules (from LegalPal README) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--color-raised, #242838)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--color-text, #EDEAE0)',
                        letterSpacing: '0.04em'
                      }}
                    >
                      /client — Client Interface
                    </span>
                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-secondary, #5B7B9A)' }}>
                      React + Vite
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.4', margin: 0 }}>
                    Styled-Components interface with consultation chat, document viewer, and mock trial flows.
                  </p>
                </div>

                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--color-raised, #242838)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--color-text, #EDEAE0)',
                        letterSpacing: '0.04em'
                      }}
                    >
                      /server — Backend Services
                    </span>
                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-secondary, #5B7B9A)' }}>
                      Node.js + Express
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.4', margin: 0 }}>
                    Modular REST API connected to MongoDB, JWT authentication, and Gemini LLM integrations.
                  </p>
                </div>

                <div
                  style={{
                    padding: '10px 12px',
                    background: 'var(--color-raised, #242838)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--color-text, #EDEAE0)',
                        letterSpacing: '0.04em'
                      }}
                    >
                      /models — Processing Layer
                    </span>
                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-accent, #B8862F)' }}>
                      Legal ML &amp; IPC
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.4', margin: 0 }}>
                    Document clause extraction, risk assessment logic, and Indian Penal Code search modules.
                  </p>
                </div>
              </div>

              {/* Core Feature Tags (from README) */}
              <div>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: 'var(--color-secondary, #5B7B9A)',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  Core Platform Features
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Legal AI Chat', 'Document Analyzer', 'Virtual Courtroom', 'IPC Finder', 'Strategy Generator'].map((feat) => (
                    <span
                      key={feat}
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'var(--color-base, #13151C)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--color-text, #EDEAE0)'
                      }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Tech Callout */}
            <div
              style={{
                marginTop: '16px',
                paddingTop: '12px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={13} style={{ color: 'var(--color-accent, #B8862F)' }} />
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  Monorepo full-stack architecture
                </span>
              </div>
              <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-secondary, #5B7B9A)' }}>
                React / Node / MongoDB
              </span>
            </div>
          </BentoCard>
        </BentoGrid>
      </div>

      <style>{`
        .about-bio-link {
          color: var(--color-accent, #B8862F);
          text-decoration: none;
          transition: text-decoration 150ms ease;
        }
        .about-bio-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
};

const socialLinkStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '8px',
  border: '1px solid var(--border-subtle)',
  background: 'var(--color-raised, #242838)',
  color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textDecoration: 'none',
  transition: 'border-color 0.2s, color 0.2s'
};

export default AboutHero;
