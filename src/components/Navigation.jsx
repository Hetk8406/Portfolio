"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Books', href: '/books' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/#contact' }
  ];

  const isLinkActive = (href) => {
    if (href === '/') return pathname === '/';
    if (href === '/projects') return pathname.startsWith('/projects');
    if (href === '/books') return pathname.startsWith('/books');
    if (href === '/about') return pathname.startsWith('/about');
    return false;
  };

  const handleLinkClick = (e, href) => {
    setIsMobileMenuOpen(false);

    if (href === '/#contact') {
      if (pathname === '/') {
        e.preventDefault();
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          if (window.__lenis) {
            window.__lenis.scrollTo(contactEl, { offset: -90 });
          } else {
            contactEl.scrollIntoView({ behavior: 'smooth' });
          }
          window.history.pushState(null, '', '#contact');
        }
      }
    } else if (href === '/' && pathname === '/') {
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
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '14px 40px' : '22px 40px',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled ? 'rgba(19, 21, 28, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent'
      }}
    >
      <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-serif"
          style={{
            textDecoration: 'none',
            color: 'var(--color-text, #EDEAE0)',
            fontSize: '17px',
            fontWeight: '400',
            letterSpacing: '-0.01em'
          }}
        >
          Het Kikani
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="nav-links-desktop">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="nav-link font-sans"
                style={{
                  color: active ? 'var(--color-text, #EDEAE0)' : 'rgba(237, 234, 224, 0.70)',
                  borderBottom: active ? '1.5px solid var(--color-accent, #B8862F)' : '1.5px solid transparent',
                  paddingBottom: '2px',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: '500',
                  letterSpacing: '0.02em',
                  transition: 'color 0.2s ease, border-color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = 'var(--color-text, #EDEAE0)';
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = 'rgba(237, 234, 224, 0.70)';
                }}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          style={{ background: 'none', border: 'none', color: 'var(--color-text, #EDEAE0)', cursor: 'pointer', padding: '4px' }}
          className="mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: scrolled ? '56px' : '72px',
              left: 0,
              right: 0,
              background: 'var(--color-panel, #1C1F2B)',
              borderBottom: '1px solid var(--border-subtle)',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              padding: '24px 32px',
              gap: '14px',
              boxShadow: '0 16px 32px rgba(0, 0, 0, 0.5)'
            }}
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans"
                  style={{
                    color: active ? 'var(--color-text, #EDEAE0)' : 'rgba(237, 234, 224, 0.70)',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--border-subtle)'
                  }}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'var(--color-accent, #B8862F)'
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (min-width: 769px) {
          .nav-links-desktop { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navigation;
