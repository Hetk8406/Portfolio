import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, X, ArrowUpRight, GraduationCap, CheckCircle2, Briefcase } from 'lucide-react';
import BentoGrid from './bento/BentoGrid';
import BentoCard from './bento/BentoCard';
import HowIBuild from './HowIBuild';

const AboutSection = ({ userData, limit }) => {
  const experience = userData?.linkedin?.experience || [];
  const education = userData?.linkedin?.education || [];
  const rawCertifications = userData?.linkedin?.certifications || [];
  const certifications = [...rawCertifications].sort((a, b) => (parseInt(b.date) || 0) - (parseInt(a.date) || 0));

  const [activeCert, setActiveCert] = useState(null);

  if (limit) return null;

  return (
    <section id="about" style={{ padding: '0 0 80px 0', background: 'var(--bg-dark-950)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        <BentoGrid>
          {/* Tile 0: Experience (Wide Tile: 12 cols) */}
          {experience.length > 0 && (
            <BentoCard
              span={{
                cols: { desktop: 12, tablet: 6, mobile: 1 },
                rows: { desktop: 1, tablet: 1, mobile: 1 }
              }}
              padding="lg"
              className="flex flex-col justify-between"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Briefcase size={15} style={{ color: 'var(--color-accent, #B8862F)' }} />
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
                    Experience
                  </span>
                </div>

                <h2
                  className="font-heading"
                  style={{
                    fontSize: '22px',
                    fontWeight: 600,
                    color: 'var(--color-text, #EDEAE0)',
                    marginBottom: '16px'
                  }}
                >
                  Professional Experience
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {experience.map((exp, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '18px 20px',
                        background: 'var(--color-raised, #242838)',
                        borderRadius: '12px',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                        <span
                          className="font-sans"
                          style={{
                            fontSize: '11px',
                            color: 'var(--color-secondary, #5B7B9A)',
                            letterSpacing: '0.08em',
                            fontVariantCaps: 'all-small-caps',
                            textTransform: 'uppercase',
                            fontWeight: 600
                          }}
                        >
                          {exp.period}{exp.location ? ` · ${exp.location}` : ''}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text, #EDEAE0)', marginBottom: '2px' }}>
                        {exp.role}
                      </h3>
                      <p style={{ fontSize: '13.5px', color: 'var(--color-accent, #B8862F)', margin: '0 0 12px 0' }}>
                        {exp.company}
                      </p>

                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {exp.highlights.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              style={{
                                fontSize: '13px',
                                lineHeight: '1.55',
                                color: 'var(--color-text-muted, rgba(237, 234, 224, 0.72))'
                              }}
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>
          )}

          {/* Tile 1: Education (Wide Tile: 12 cols, two side-by-side entries) */}
          <BentoCard
            span={{
              cols: { desktop: 12, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="lg"
            className="flex flex-col justify-between"
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <GraduationCap size={15} style={{ color: 'var(--color-accent, #B8862F)' }} />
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
                  Academic Foundation
                </span>
              </div>

              <h2
                className="font-heading"
                style={{
                  fontSize: '22px',
                  fontWeight: 600,
                  color: 'var(--color-text, #EDEAE0)',
                  marginBottom: '16px'
                }}
              >
                Education &amp; Qualifications
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '16px'
                }}
              >
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '16px 20px',
                      background: 'var(--color-raised, #242838)',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span
                          className="font-sans"
                          style={{
                            fontSize: '11px',
                            color: 'var(--color-secondary, #5B7B9A)',
                            letterSpacing: '0.08em',
                            fontVariantCaps: 'all-small-caps',
                            textTransform: 'uppercase',
                            fontWeight: 600
                          }}
                        >
                          {edu.period}
                        </span>
                        {edu.grade && (
                          <span style={{ fontSize: '10.5px', color: 'var(--color-accent, #B8862F)', fontWeight: 500 }}>
                            {edu.grade}
                          </span>
                        )}
                      </div>

                      <h3 style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--color-text, #EDEAE0)', marginBottom: '4px' }}>
                        {edu.degree}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted, rgba(237, 234, 224, 0.7))', margin: 0 }}>
                        {edu.institution}{edu.location ? ` · ${edu.location}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Tile 2: How I Build (Wide Tile: 12 cols, 3 horizontal groups on desktop) */}
          <BentoCard
            span={{
              cols: { desktop: 12, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="lg"
          >
            <div style={{ marginBottom: '16px' }}>
              <span
                className="font-sans"
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--color-accent, #C4933E)',
                  letterSpacing: '0.08em',
                  fontVariantCaps: 'all-small-caps',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '6px'
                }}
              >
                Engineering Method
              </span>
              <h2
                className="font-heading"
                style={{
                  fontSize: '22px',
                  fontWeight: 600,
                  color: 'var(--color-text, #EDEAE0)',
                  margin: 0
                }}
              >
                How I Build
              </h2>
            </div>

            {/* Embedded Full View of HowIBuild Component */}
            <HowIBuild variant="full" />
          </BentoCard>

          {/* Tile 3: Certifications & Licenses (Wide Tile: 12 cols, thumbnail grid 3-4 per row) */}
          {certifications.length > 0 && (
            <BentoCard
              span={{
                cols: { desktop: 12, tablet: 6, mobile: 1 },
                rows: { desktop: 1, tablet: 1, mobile: 1 }
              }}
              padding="lg"
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-accent, #B8862F)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '6px'
                    }}
                  >
                    Credentials &amp; Licenses
                  </span>
                  <h2
                    className="font-heading"
                    style={{
                      fontSize: '22px',
                      fontWeight: 600,
                      color: 'var(--color-text, #EDEAE0)',
                      margin: 0
                    }}
                  >
                    Verified Specializations ({certifications.length})
                  </h2>
                </div>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    color: 'var(--color-text-muted)',
                    fontVariantCaps: 'all-small-caps',
                    letterSpacing: '0.06em'
                  }}
                >
                  Click any credential to open verification modal
                </span>
              </div>

              {/* Grid of Certifications */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                  gap: '12px'
                }}
              >
                {certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveCert(cert)}
                    style={{
                      padding: '16px',
                      background: 'var(--color-raised, #242838)',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'border-color 0.2s, transform 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-subtle)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div
                          style={{
                            padding: '6px',
                            borderRadius: '6px',
                            background: 'rgba(184, 134, 47, 0.08)',
                            color: 'var(--color-accent, #B8862F)'
                          }}
                        >
                          <Award size={16} />
                        </div>
                        <span
                          className="font-sans"
                          style={{
                            fontSize: '10.5px',
                            color: 'var(--color-secondary, #5B7B9A)',
                            fontWeight: 600,
                            letterSpacing: '0.06em'
                          }}
                        >
                          {cert.date}
                        </span>
                      </div>

                      <h4
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: 'var(--color-text, #EDEAE0)',
                          marginBottom: '4px',
                          lineHeight: '1.3'
                        }}
                      >
                        {cert.name}
                      </h4>
                      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', margin: 0 }}>
                        {cert.issuer}
                      </p>
                    </div>

                    <div
                      style={{
                        marginTop: '14px',
                        paddingTop: '10px',
                        borderTop: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span
                        className="font-sans"
                        style={{
                          fontSize: '10.5px',
                          color: 'var(--color-accent, #B8862F)',
                          fontWeight: 500,
                          fontVariantCaps: 'all-small-caps',
                          letterSpacing: '0.06em'
                        }}
                      >
                        Inspect Certificate
                      </span>
                      <ArrowUpRight size={13} style={{ color: 'var(--color-accent, #B8862F)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </BentoCard>
          )}
        </BentoGrid>
      </div>

      {/* Flat Certificate Modal Overlay */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(5, 5, 8, 0.85)',
              zIndex: 1100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '100%',
                maxWidth: '680px',
                maxHeight: '90vh',
                background: 'var(--color-panel, #1C1F2B)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar */}
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--color-raised, #242838)'
                }}
              >
                <div>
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
                    {activeCert.issuer} • {activeCert.date}
                  </span>
                  <h3
                    style={{
                      fontSize: '17px',
                      fontWeight: 600,
                      color: 'var(--color-text, #EDEAE0)',
                      margin: '2px 0 0 0'
                    }}
                  >
                    {activeCert.name}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveCert(null)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--color-text, #EDEAE0)',
                    padding: '8px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Certificate Viewer Preview */}
              <div
                style={{
                  height: activeCert.image && activeCert.image.toLowerCase().endsWith('.pdf') ? '420px' : '300px',
                  background: 'var(--color-base, #13151C)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {activeCert.image ? (
                  activeCert.image.toLowerCase().endsWith('.pdf') ? (
                    <iframe
                      src={`/images/certificates/${activeCert.image}#toolbar=0&navpanes=0`}
                      style={{ width: '100%', height: '100%', border: 'none' }}
                      title={activeCert.name}
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`/images/certificates/${activeCert.image}`}
                      alt={activeCert.name}
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                  )
                ) : (
                  <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    <Award size={48} style={{ margin: '0 auto 12px auto', opacity: 0.4 }} />
                    <p style={{ fontSize: '13px', margin: 0 }}>Verified Credential Document</p>
                  </div>
                )}
              </div>

              {/* Description & Action */}
              <div
                style={{
                  padding: '20px',
                  background: 'var(--color-panel, #1C1F2B)',
                  borderTop: '1px solid var(--border-subtle)'
                }}
              >
                {activeCert.description && (
                  <p
                    style={{
                      fontSize: '13px',
                      lineHeight: '1.6',
                      color: 'var(--color-text-muted)',
                      margin: '0 0 16px 0'
                    }}
                  >
                    {activeCert.description}
                  </p>
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--color-accent, #B8862F)' }} />
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      Credential Verified • Issued {activeCert.date}
                    </span>
                  </div>

                  {activeCert.link && activeCert.link !== '#' && (
                    <a
                      href={activeCert.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        color: 'var(--color-accent, #B8862F)',
                        textDecoration: 'none',
                        fontWeight: 600
                      }}
                    >
                      Open Full Document <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;
