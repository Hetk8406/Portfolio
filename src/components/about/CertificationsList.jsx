"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X } from 'lucide-react';

export default function CertificationsList({ certifications }) {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert]);

  return (
    <>
      <div className="border-t border-[rgba(237,234,224,0.10)]">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="flex flex-col justify-between gap-3 border-b border-[rgba(237,234,224,0.08)] py-4 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-serif text-[17px] font-normal text-[#EDEAE0]">
                {cert.name}
              </h3>
              {(cert.issuer || cert.date) && (
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[rgba(237,234,224,0.52)]">
                  {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>

            {cert.image ? (
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-[4px] border border-[rgba(237,234,224,0.16)] bg-transparent px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4933E]"
              >
                <Eye size={12} aria-hidden="true" />
                <span>Preview</span>
              </button>
            ) : (
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[rgba(237,234,224,0.4)]">
                Listed on Resume
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Accessible Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.name} certificate preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[820px] overflow-hidden rounded-[6px] border border-[rgba(237,234,224,0.16)] bg-[#13151B]"
            >
              <div className="flex items-center justify-between border-b border-[rgba(237,234,224,0.10)] px-5 py-4">
                <div>
                  <h4 className="font-serif text-[18px] font-normal text-[#EDEAE0]">
                    {activeCert.name}
                  </h4>
                  {(activeCert.issuer || activeCert.date) && (
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C4933E]">
                      {[activeCert.issuer, activeCert.date].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[rgba(237,234,224,0.16)] text-[#EDEAE0] transition-colors hover:border-[#C4933E] hover:text-[#C4933E]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="relative aspect-[4/3] w-full bg-[#0C0D10]">
                <Image
                  src={activeCert.image}
                  alt={`${activeCert.name} certificate`}
                  fill
                  sizes="(max-width: 820px) 95vw, 820px"
                  className="object-contain p-3"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
