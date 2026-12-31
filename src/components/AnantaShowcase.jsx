"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, X, ArrowLeft, ArrowRight, BookOpen, Clock, FileText, Globe } from 'lucide-react';
import Link from 'next/link';
import { BentoGrid, BentoCard } from './bento';

const AnantaShowcase = ({ limit, isStandalonePage = false }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [readingBook, setReadingBook] = useState(null);

  const books = [
    {
      id: 1,
      title: "Ananta: The Infinite Cycle",
      volume: "VOLUME 01",
      pdfUrl: "/Ananta - The Infinite Cycle.pdf",
      coverImage: "ananta-vol1.webp",
      fit: "contain",
      position: "center",
      tagline: "A memory is not a recording. It is a fragile reconstruction of what once was.",
      pages: 252,
      language: "English",
      format: "PDF Edition",
      readingTime: "approx. 10 hrs",
      genres: ["Science Fiction", "Philosophical Fiction", "Reality-Bending"],
      themes: ["Memory", "Identity", "Infinite Loops", "Consciousness", "Reality"],
      description: "A deep dive into recursive loops, identity containment, and the boundaries of human recollection. Where time behaves like an unhandled loop, and memory is only a reconstruction.",
    },
    {
      id: 2,
      title: "Ananta: The Unwritten Dark",
      volume: "VOLUME 02",
      pdfUrl: "/Ananta - The Unwritten Dark.pdf",
      coverImage: "ananta-vol2.webp",
      fit: "contain",
      position: "center",
      tagline: "At the end of memory erosion lies the silence between code segments.",
      pages: 290,
      language: "English",
      format: "PDF Edition",
      readingTime: "approx. 15 hrs",
      genres: ["Science Fiction", "Philosophical Fiction", "Reality-Bending"],
      themes: ["Consciousness", "Language", "Reality", "Meaning", "Detachment"],
      description: "Exploring the edge of memory erosion, the silence between code segments, and the final state of empty information. An existential sci-fi narrative mapping reality onto entropy.",
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const booksGridRef = useRef(null);

  return (
    <section id="books" style={{ padding: '120px 0', borderBottom: '1px solid var(--border-subtle)', background: 'var(--color-base, #13151C)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="font-mono" style={{ fontSize: '11px', fontWeight: '500', color: 'var(--color-accent, #C4933E)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>
            Connected Sci-Fi Duology · Two Volumes
          </span>
          {isStandalonePage ? (
            <h1 className="font-serif" style={{ fontSize: 'clamp(38px, 6vw, 64px)', fontWeight: '300', lineHeight: '1.05', letterSpacing: '-0.03em', marginBottom: '16px', color: 'var(--color-text, #EDEAE0)' }}>
              The Bookshelf
            </h1>
          ) : (
            <h2 className="font-serif" style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: '300', lineHeight: '1.1', marginBottom: '16px', color: 'var(--color-text, #EDEAE0)' }}>
              Books
            </h2>
          )}
          <p className="font-serif" style={{ color: 'rgba(237, 234, 224, 0.75)', fontSize: '16.5px', maxWidth: '620px', margin: '0 auto', fontWeight: '300', lineHeight: '1.68' }}>
            A story about loops, memory, and reality. Mapping existential queries onto technological allegories.
          </p>

          {/* Duology Connection Strip */}
          <div style={{
            maxWidth: '680px',
            margin: '32px auto 0',
            padding: '14px 20px',
            borderTop: '1px solid rgba(237, 234, 224, 0.12)',
            borderBottom: '1px solid rgba(237, 234, 224, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontFamily: 'var(--font-jetbrains-mono), monospace',
            fontSize: '11px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'rgba(237, 234, 224, 0.65)'
          }}>
            <span style={{ color: '#EDEAE0' }}>Book 01 · The Infinite Cycle</span>
            <span style={{ color: '#C4933E' }} aria-hidden="true">→</span>
            <span style={{ color: '#EDEAE0' }}>Book 02 · The Unwritten Dark</span>
          </div>
        </div>

        <BentoGrid ref={booksGridRef} style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {books.slice(0, limit || books.length).map((book, idx) => (
            <BentoCard
              key={book.id}
              span={{
                cols: { desktop: 6, tablet: 6, mobile: 1 },
                rows: { desktop: 1, tablet: 1, mobile: 1 }
              }}
              padding="lg"
              hover="border"
              className="book-entry-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: 1,
                minHeight: '440px'
              }}
            >
              <div>
                {/* Volume Tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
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
                    {book.volume} • Book {book.id}
                  </span>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase'
                    }}
                  >
                    {book.pages} Pages
                  </span>
                </div>

                {/* Book Cover Area */}
                <div style={{
                  height: '240px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '12px',
                  background: 'var(--color-base, #13151C)',
                  border: '1px solid var(--border-subtle)',
                  padding: '16px',
                  marginBottom: '20px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <Image
                    src={`/images/books/${book.coverImage}`}
                    alt={`${book.title} book cover`}
                    width={160}
                    height={216}
                    style={{
                      height: '100%',
                      width: 'auto',
                      maxWidth: '160px',
                      objectFit: 'contain',
                      borderRadius: '4px',
                      boxShadow: '0 12px 28px rgba(0,0,0,0.6)',
                      display: 'block'
                    }}
                  />
                </div>

                {/* Title & One-line Tagline */}
                <h3 className="font-serif" style={{ fontSize: '22px', fontWeight: '400', color: 'var(--color-text, #EDEAE0)', marginBottom: '8px' }}>
                  {book.title}
                </h3>
                <p className="font-serif" style={{ fontStyle: 'italic', color: 'var(--color-accent, #B8862F)', fontSize: '13.5px', lineHeight: '1.5', marginBottom: '12px' }}>
                  &ldquo;{book.tagline}&rdquo;
                </p>
                <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                  {book.description}
                </p>
              </div>

              {/* Action Buttons: Read preview & Publication Details */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)'
              }}>
                <button
                  type="button"
                  onClick={() => setReadingBook(book)}
                  className="font-sans"
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '10px 18px',
                    borderRadius: '6px',
                    background: 'var(--color-text, #EDEAE0)',
                    color: 'var(--color-base, #13151C)',
                    fontSize: '12px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <BookOpen size={13} />
                  <span>Read Preview</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="font-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    background: 'transparent',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--color-text, #EDEAE0)',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)';
                    e.currentTarget.style.color = 'var(--color-accent, #B8862F)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                    e.currentTarget.style.color = 'var(--color-text, #EDEAE0)';
                  }}
                >
                  <FileText size={13} />
                  <span>Synopsis</span>
                </button>
              </div>
            </BentoCard>
          ))}
        </BentoGrid>

        {limit && books.length > limit && (
          <div style={{ textAlign: 'center', marginTop: '56px' }}>
            <Link
              href="/books"
              className="editorial-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                padding: '4px 0'
              }}
            >
              Explore Complete Duology Volumes &rarr;
            </Link>
          </div>
        )}
      </div>

      {/* Book Detail Page / Modal */}
      <AnimatePresence>
        {selectedBook && !readingBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(5, 5, 5, 0.98)',
              backdropFilter: 'blur(8px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '100%',
                maxWidth: '1100px',
                maxHeight: '90vh',
                background: 'var(--bg-dark-900)',
                border: '1px solid var(--border-strong)',
                borderRadius: '8px',
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                overflowY: 'auto',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedBook(null)}
                style={{
                  position: 'absolute',
                  top: '24px',
                  right: '24px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                  padding: '8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  zIndex: 100,
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.08)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.02)'}
              >
                <X size={16} />
              </button>

              {/* Detail Grid Body */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '400px 1fr',
                gap: '56px',
                padding: '56px'
              }} className="book-detail-grid">
                
                {/* Left: Premium Book Cover Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{
                    background: '#09090b',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    padding: '30px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '480px'
                  }} className="book-detail-cover-container">
                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                      <Image
                        src={`/images/books/${selectedBook.coverImage}`}
                        alt={`${selectedBook.title} cover preview`}
                        fill
                        sizes="(max-width: 768px) 80vw, 360px"
                        style={{
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.75))'
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Publication Metadata Deck */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '4px',
                    padding: '16px 20px'
                  }}>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: 'var(--color-secondary, #5B7B9A)',
                        letterSpacing: '0.08em',
                        fontVariantCaps: 'all-small-caps',
                        textTransform: 'uppercase',
                        marginBottom: '4px',
                        display: 'block'
                      }}
                    >
                      Publication Information
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      <FileText size={12} />
                      <span>Format: {selectedBook.format} ({selectedBook.pages} Pages)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      <Globe size={12} />
                      <span>Language: {selectedBook.language}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      <Clock size={12} />
                      <span>Est. Reading Time: {selectedBook.readingTime}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Book Meta & Narrative */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                    
                    {/* Header: Title and Badges */}
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                        <span
                          className="font-sans"
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: '4px',
                            padding: '3px 8px',
                            color: 'var(--color-accent, #B8862F)',
                            letterSpacing: '0.06em',
                            fontVariantCaps: 'all-small-caps',
                            textTransform: 'uppercase'
                          }}
                        >
                          Book {selectedBook.id} of the Ananta Duology
                        </span>
                        {selectedBook.genres.map((g, idx) => (
                          <span
                            key={idx}
                            className="font-sans"
                            style={{
                              fontSize: '11px',
                              background: 'rgba(255,255,255,0.02)',
                              border: '1px solid var(--border-subtle)',
                              borderRadius: '4px',
                              padding: '3px 8px',
                              color: 'var(--text-muted)',
                              fontVariantCaps: 'all-small-caps',
                              letterSpacing: '0.06em',
                              textTransform: 'uppercase'
                            }}
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-heading" style={{ fontSize: '38px', lineHeight: '1.1', color: 'var(--text-primary)' }}>
                        {selectedBook.title}
                      </h2>
                      <p className="font-sans" style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '8px', borderLeft: '2px solid var(--color-accent, #B8862F)', paddingLeft: '12px', fontStyle: 'italic' }}>
                        &ldquo;{selectedBook.tagline}&rdquo;
                      </p>
                    </div>

                    {/* About Book Synopsis */}
                    <div>
                      <h4
                        className="font-sans"
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: 'var(--color-secondary, #5B7B9A)',
                          letterSpacing: '0.08em',
                          fontVariantCaps: 'all-small-caps',
                          textTransform: 'uppercase',
                          marginBottom: '8px'
                        }}
                      >
                        Synopsis &amp; Overview
                      </h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.7', margin: 0, fontWeight: '300', maxWidth: '620px' }}>
                        {selectedBook.description} Additional chapters explore recursive frameworks, temporal erosion, and the systemic deletion of cognitive identity across loops.
                      </p>
                    </div>

                    {/* Themes and Concepts chips */}
                    <div>
                      <h4
                        className="font-sans"
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: 'var(--color-secondary, #5B7B9A)',
                          letterSpacing: '0.08em',
                          fontVariantCaps: 'all-small-caps',
                          textTransform: 'uppercase',
                          marginBottom: '10px'
                        }}
                      >
                        Themes &amp; Core Concepts
                      </h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {selectedBook.themes.map((theme, idx) => (
                          <span
                            key={idx}
                            className="font-mono"
                            style={{
                              fontSize: '11px',
                              background: 'rgba(255, 255, 255, 0.02)',
                              border: '1px solid var(--border-subtle)',
                              borderRadius: '30px',
                              padding: '6px 14px',
                              color: 'var(--text-secondary)',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.borderColor = 'var(--text-primary)';
                              e.target.style.color = 'var(--text-primary)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.borderColor = 'var(--border-subtle)';
                              e.target.style.color = 'var(--text-secondary)';
                            }}
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions & Series Progression */}
                  <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    
                    {/* Read / Download Buttons */}
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button
                        onClick={() => setReadingBook(selectedBook)}
                        className="btn-primary"
                        style={{
                          flex: 1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '14px 28px',
                          borderRadius: '30px',
                          background: '#f4f4f5',
                          color: '#050505',
                          border: '1px solid #f4f4f5',
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '12px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <BookOpen size={14} /> Read Online
                      </button>
                      
                      <a
                        href={selectedBook.pdfUrl}
                        download={selectedBook.title + ".pdf"}
                        style={{
                          flex: 1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '14px 28px',
                          borderRadius: '30px',
                          background: 'transparent',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '12px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          textDecoration: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(255,255,255,0.03)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'transparent';
                        }}
                      >
                        <Download size={14} /> Download PDF
                      </a>
                    </div>

                    {/* Series Progression Timeline */}
                    <div style={{
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: selectedBook.id === 1 ? 'var(--text-primary)' : 'var(--text-muted)'
                        }} />
                        <div style={{ width: '40px', height: '1px', background: 'var(--border-subtle)' }} />
                        <div style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: selectedBook.id === 2 ? 'var(--text-primary)' : 'var(--text-muted)'
                        }} />
                        <span className="font-mono" style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginLeft: '8px' }}>
                          Duology Path
                        </span>
                      </div>

                      {selectedBook.id === 1 ? (
                        <button
                          onClick={() => setSelectedBook(books[1])}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '11px',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <span>Continue to Volume 02</span>
                          <ArrowRight size={12} />
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedBook(books[0])}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '11px',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <ArrowLeft size={12} />
                          <span>Return to Volume 01</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen PDF Reader Overlay */}
      <AnimatePresence>
        {readingBook && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1100,
              background: 'var(--bg-dark-950)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Minimal Distraction-free Header */}
            <div style={{
              height: '70px',
              borderBottom: '1px solid var(--border-subtle)',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-dark-900)',
              zIndex: 10
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <Image
                  src={`/images/books/${readingBook.coverImage}`}
                  alt={`${readingBook.title} thumbnail`}
                  width={28}
                  height={40}
                  style={{
                    height: '40px',
                    width: 'auto',
                    objectFit: 'cover',
                    borderRadius: '2px',
                    border: '1px solid rgba(255,255,255,0.06)'
                  }}
                />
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
                      display: 'block'
                    }}
                  >
                    {readingBook.volume} — Reader Preview
                  </span>
                  <h3 className="font-heading" style={{ fontSize: '15px', margin: 0, color: 'var(--text-primary)' }}>
                    {readingBook.title}
                  </h3>
                </div>
              </div>

              {/* Controls */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <a
                  href={readingBook.pdfUrl}
                  download={readingBook.title + ".pdf"}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    borderRadius: '30px',
                    border: '1px solid var(--border-strong)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '11px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontWeight: '600',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.02)'}
                >
                  <Download size={12} /> Download
                </a>
                
                <button
                  onClick={() => setReadingBook(null)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--text-primary)',
                    padding: '8px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.03)'}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div style={{ flex: 1, position: 'relative', width: '100%', background: '#050505' }}>
              <iframe
                src={readingBook.pdfUrl + "#toolbar=0&navpanes=0&scrollbar=1"}
                width="100%"
                height="100%"
                style={{ border: 'none' }}
                title={readingBook.title}
              />

              {/* Floating Back button */}
              <button
                onClick={() => setReadingBook(null)}
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  borderRadius: '30px',
                  background: '#09090b',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                  fontSize: '11px',
                  fontFamily: 'JetBrains Mono, monospace',
                  letterSpacing: '1px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                  cursor: 'pointer',
                  zIndex: 100,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.03)'}
                onMouseLeave={(e) => e.target.style.background = '#09090b'}
              >
                <ArrowLeft size={14} />
                <span>Back to Overview</span>
              </button>

              {/* Mobile download fallback message */}
              <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#0E0E11',
                border: '1px solid var(--border-subtle)',
                padding: '10px 20px',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'var(--text-secondary)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                pointerEvents: 'none',
                zIndex: 10,
                textAlign: 'center',
                width: 'calc(100% - 40px)',
                maxWidth: '450px'
              }}>
                If the document doesn&apos;t display,{' '}
                <a
                  href={readingBook.pdfUrl}
                  download={readingBook.title + ".pdf"}
                  style={{ color: 'var(--text-primary)', textDecoration: 'underline', pointerEvents: 'auto', fontWeight: '600' }}
                >
                  click here to download it
                </a>
                .
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .book-item-card:hover .book-card-cover-img {
          transform: scale(1.03) translateY(-4px);
        }
        .book-item-card:hover .indicator-arrow {
          transform: translateX(4px);
        }
        @media (max-width: 900px) {
          .book-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
            padding: 30px !important;
          }
          .book-detail-cover-container {
            height: 380px !important;
          }
          .books-duology-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AnantaShowcase;
