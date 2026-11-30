import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Download, ArrowRight, ExternalLink, Database, Server, Cpu, CheckCircle2, FileText } from 'lucide-react';
import Link from 'next/link';
import BentoGrid from './bento/BentoGrid';
import BentoCard from './bento/BentoCard';

const AboutHero = ({ userData, isSummary }) => {
  const personalInfo = userData?.personalInfo || {};
  const socialLinks = personalInfo?.socialLinks || {};

  return (
    <section style={{ padding: '40px 0 30px 0', position: 'relative', background: 'var(--bg-dark-950)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        <BentoGrid>
          {/* Left Bento Tile: Biography & Academic Focus */}
          <BentoCard
            span={{
              desktop: { cols: 7, rows: 2 },
              tablet: { cols: 6, rows: 2 },
              mobile: { cols: 1, rows: 1 }
            }}
            padding="lg"
            className="flex flex-col justify-between"
          >
            <div>
              {/* Small-Caps Kicker */}
              <span className="section-tag" style={{ marginBottom: '12px' }}>
                Philosophy &amp; Profile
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
                  Systems Architecture &amp; Data Science
                </span>
              </div>

              {/* Bio Paragraph */}
              <p
                style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))',
                  maxWidth: '560px',
                  fontWeight: '300',
                  marginBottom: '24px'
                }}
              >
                I specialize in building scalable web applications and exploring predictive systems through Machine Learning &amp; Data Science. I focus on creating high-performance codebases, structured backend layers, and training regression models for complex analytics.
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
                    B.Tech CSE (Data Science)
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
                    GTU (Gujarat Tech Univ)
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
                    Ahmedabad, India
                  </span>
                </div>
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
                  href="mailto:hetkikani804@gmail.com"
                  style={socialLinkStyle}
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </BentoCard>

          {/* Right Bento Tile: Concrete Technical Artifact — LegalPal Before/After Architecture */}
          <BentoCard
            span={{
              desktop: { cols: 5, rows: 2 },
              tablet: { cols: 6, rows: 2 },
              mobile: { cols: 1, rows: 1 }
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
                  Project Artifact — LegalPal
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
                Statutory Retrieval Optimization
              </h2>
              <p
                style={{
                  fontSize: '13px',
                  lineHeight: '1.5',
                  color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))',
                  marginBottom: '20px'
                }}
              >
                Engineering notes on refactoring the Lawyer.AI core document search pipeline from raw text scanning to chunked vector retrieval.
              </p>

              {/* Before vs After Comparison Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {/* Before Card */}
                <div
                  style={{
                    padding: '12px 14px',
                    background: 'rgba(239, 68, 68, 0.04)',
                    border: '1px solid rgba(239, 68, 68, 0.15)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 600,
                        color: 'rgba(239, 68, 68, 0.85)',
                        letterSpacing: '0.08em',
                        fontVariantCaps: 'all-small-caps',
                        textTransform: 'uppercase'
                      }}
                    >
                      Baseline: Unindexed Corpus Scan
                    </span>
                    <span className="font-mono" style={{ fontSize: '10px', color: 'rgba(239, 68, 68, 0.7)' }}>
                      Latency: ~1,840ms
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: '1.45', margin: 0 }}>
                    Full sequential regex scanning over unsegmented Indian legal codes. High memory utilization and latency spikes on concurrent user queries.
                  </p>
                </div>

                {/* After Card */}
                <div
                  style={{
                    padding: '12px 14px',
                    background: 'rgba(184, 134, 47, 0.05)',
                    border: '1px solid rgba(184, 134, 47, 0.25)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 600,
                        color: 'var(--color-accent, #B8862F)',
                        letterSpacing: '0.08em',
                        fontVariantCaps: 'all-small-caps',
                        textTransform: 'uppercase'
                      }}
                    >
                      Optimized: Semantic Vector Index
                    </span>
                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-accent, #B8862F)' }}>
                      Latency: &lt; 210ms
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--color-text, #EDEAE0)', lineHeight: '1.45', margin: 0 }}>
                    Statutory articles tokenized and chunked with vector embeddings. Cached schema middleware and sub-second retrieval across statutory precedents.
                  </p>
                </div>
              </div>

              {/* Architecture Pipeline Flow Diagram */}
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
                  Pipeline Flow
                </span>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '6px',
                    background: 'var(--color-base, #13151C)',
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={diagramNodeStyle}>
                    <FileText size={13} style={{ color: 'var(--color-secondary, #5B7B9A)' }} />
                    <span style={diagramNodeTextStyle}>Client Query</span>
                  </div>
                  <div style={diagramNodeStyle}>
                    <Server size={13} style={{ color: 'var(--color-secondary, #5B7B9A)' }} />
                    <span style={diagramNodeTextStyle}>API Router</span>
                  </div>
                  <div style={diagramNodeStyle}>
                    <Database size={13} style={{ color: 'var(--color-accent, #B8862F)' }} />
                    <span style={diagramNodeTextStyle}>Vector Index</span>
                  </div>
                  <div style={diagramNodeStyle}>
                    <Cpu size={13} style={{ color: 'var(--color-accent, #B8862F)' }} />
                    <span style={diagramNodeTextStyle}>Context Match</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Takeaway */}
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
                  88% query latency reduction verified
                </span>
              </div>
              <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-secondary, #5B7B9A)' }}>
                JavaScript / Python
              </span>
            </div>
          </BentoCard>
        </BentoGrid>
      </div>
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

const diagramNodeStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  padding: '6px 4px',
  background: 'var(--color-panel, #1C1F2B)',
  borderRadius: '6px',
  border: '1px solid var(--border-subtle)',
  textAlign: 'center'
};

const diagramNodeTextStyle = {
  fontSize: '9.5px',
  fontWeight: 500,
  color: 'var(--color-text, #EDEAE0)',
  lineHeight: '1.2'
};

export default AboutHero;
