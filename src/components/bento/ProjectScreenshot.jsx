"use client";

import React, { useState } from 'react';

/**
 * Robust image loader for GitHub repository screenshots.
 * Tries raw.githubusercontent.com candidate paths across branches/folders,
 * with fallbacks and a sleek fallback UI if no screenshot exists.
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

  const getCandidateSources = (path, url) => {
    const candidates = [];
    if (path) {
      if (path.startsWith('http://') || path.startsWith('https://')) {
        return [path];
      }
      const filename = path.split('/').pop();
      const encodedFilename = encodeURIComponent(filename);
      candidates.push(path);
      candidates.push(filename);
      candidates.push(encodedFilename);
    }

    if (url) {
      const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (match) {
        const owner = match[1];
        const repo = match[2].replace(/\.git$/, '');
        const filename = path ? path.split('/').pop() : 'screenshot.png';
        const encodedFilename = encodeURIComponent(filename);

        const subpaths = [
          path ? encodeURI(path) : null,
          encodedFilename,
          `${repo}/${encodedFilename}`,
          `Screenshot/${encodedFilename}`,
          `screenshots/${encodedFilename}`,
          `images/${encodedFilename}`,
          `assets/${encodedFilename}`,
          'screenshot.png',
          'Screenshot.png',
          'preview.png',
          'cover.png',
        ].filter(Boolean);

        const branches = ['main', 'master'];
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

    if (path) {
      candidates.push(`/images/projects/${path}`);
    }

    return candidates;
  };

  const sources = getCandidateSources(imagePath, repoUrl);

  const handleImageError = () => {
    if (srcIndex < sources.length - 1) {
      setSrcIndex(prev => prev + 1);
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
          {fallbackTitle || 'Project Preview'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={sources[srcIndex]}
      alt={alt || fallbackTitle || 'Project Preview'}
      onError={handleImageError}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        borderRadius: '8px',
        ...style,
      }}
      loading="lazy"
    />
  );
}
