"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { projectMocksMap } from '../../data/projectMocks';

/**
 * Robust image loader for GitHub repository screenshots.
 * Resolves images directly from raw.githubusercontent.com across branches (main/master)
 * and repository subpaths, with an elegant fallback UI if every candidate fails.
 */
export default function ProjectScreenshot({
  repoUrl,
  imagePath,
  alt,
  className = '',
  style = {},
  fallbackTitle,
}) {
  const [srcIndex, setSrcIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  // If imagePath was not passed directly, look it up in projectMocksMap by project name/title
  const resolvedPath = imagePath || projectMocksMap[fallbackTitle]?.image || projectMocksMap[alt]?.image || null;

  const getCandidateSources = (path, url) => {
    if (!path && !url) return [];
    if (path && (path.startsWith('http://') || path.startsWith('https://'))) {
      return [path];
    }

    const candidates = [];
    const filename = path ? path.split('/').pop() : 'screenshot.png';

    if (url) {
      const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (match) {
        const owner = match[1];
        // Clean repo slug from URL, e.g. "Customer-Churn-Predictor-REST-API"
        const repo = match[2].replace(/\.git$/, '');
        const encodedPath = path ? encodeURI(path) : null;
        const encodedFilename = encodeURIComponent(filename);

        const branches = ['main', 'master'];
        const subpaths = [
          encodedPath,
          encodedFilename,
          `${repo}/${encodedFilename}`,
          `${repo}/${filename}`,
          `Screenshot/${encodedFilename}`,
          `screenshots/${encodedFilename}`,
          `images/${encodedFilename}`,
          `assets/${encodedFilename}`,
          `screenshots/${filename}`,
          `Screenshot/${filename}`,
          'screenshot.png',
          'Screenshot.png',
          'preview.png',
          'cover.png'
        ].filter(Boolean);

        for (const branch of branches) {
          for (const sub of subpaths) {
            const candidateUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${sub}`;
            if (!candidates.includes(candidateUrl)) {
              candidates.push(candidateUrl);
            }
          }
        }
      }
    }

    // Local asset fallback as final resort
    if (path) {
      candidates.push(`/images/projects/${path}`);
    }

    return candidates;
  };

  const sources = getCandidateSources(resolvedPath, repoUrl);

  const handleImageError = () => {
    if (srcIndex < sources.length - 1) {
      setSrcIndex((prev) => prev + 1);
    } else {
      setHasError(true);
    }
  };

  if (hasError || sources.length === 0) {
    return (
      <div
        className={className}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '140px',
          background: 'var(--color-raised, #242838)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          color: 'var(--text-muted)',
          boxSizing: 'border-box',
          ...style,
        }}
      >
        <span
          className="font-sans"
          style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            fontVariantCaps: 'all-small-caps',
            textTransform: 'uppercase',
            color: 'var(--color-secondary, #5B7B9A)'
          }}
        >
          Repo Screenshot
        </span>
        <span className="font-sans" style={{ fontSize: '13px', color: 'var(--text-primary)', marginTop: '4px', fontWeight: '500' }}>
          {fallbackTitle || alt || 'Project Preview'}
        </span>
      </div>
    );
  }

  return (
    <Image
      key={sources[srcIndex]}
      src={sources[srcIndex]}
      alt={alt || fallbackTitle || 'Project Preview'}
      fill
      unoptimized
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
      onError={handleImageError}
      className={className}
      style={{
        objectFit: 'cover',
        display: 'block',
        borderRadius: '8px',
        ...style,
      }}
    />
  );
}
