"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import Link from 'next/link';
import { resumeData } from '../data/resumeData';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'Books', href: '/books' },
  { name: 'About', href: '/about' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const isLinkActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const handleLinkClick = (e, href) => {
    setIsMobileMenuOpen(false);

    if (href === '/' && pathname === '/') {
      e.preventDefault();
      if (window.__lenis) {
        window.__lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      window.history.pushState(null, '', '/');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0C0D10]/95 border-b border-[rgba(237,234,224,0.10)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 md:px-10 lg:px-12"
      >
        {/* Wordmark */}
        <Link
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-serif text-[19px] font-medium tracking-[-0.02em] text-[#EDEAE0] no-underline transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E]"
        >
          {resumeData.personal.name}
          <span className="text-[#C4933E]" aria-hidden="true">
            .
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative font-sans text-[12px] font-medium uppercase tracking-[0.12em] no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4933E] ${
                    active
                      ? 'text-[#EDEAE0]'
                      : 'text-[rgba(237,234,224,0.68)] hover:text-[#EDEAE0]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[6px] left-0 right-0 h-[1.5px] bg-[#C4933E]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <a
            href={resumeData.personal.resumePdf}
            download
            className="inline-flex items-center gap-2 rounded-[4px] border border-[rgba(237,234,224,0.18)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#EDEAE0] no-underline transition-colors duration-200 hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
          >
            <span>Resume</span>
            <Download size={12} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.14)] bg-transparent text-[#EDEAE0] transition-colors duration-200 hover:border-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E] md:hidden"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[rgba(237,234,224,0.12)] bg-[#13151B] px-6 py-6 md:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between border-b border-[rgba(237,234,224,0.08)] py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.12em] no-underline transition-colors ${
                      active
                        ? 'text-[#EDEAE0]'
                        : 'text-[rgba(237,234,224,0.72)] hover:text-[#EDEAE0]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#C4933E]"
                      />
                    )}
                  </Link>
                );
              })}

              <a
                href={resumeData.personal.resumePdf}
                download
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#C4933E] bg-[#C4933E]/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#EDEAE0] no-underline transition-colors hover:bg-[#C4933E] hover:text-[#0C0D10]"
              >
                <span>Download Resume</span>
                <Download size={13} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
