import React from 'react';
import Link from 'next/link';

/**
 * BentoCard Component
 * Flat aesthetic: 1px border, panel background (#1C1F2B), 20px radius, flat (no glass blur, no glow).
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {Object} [props.span] - Column and row span configuration across breakpoints:
 *   cols: { desktop: 6, tablet: 6, mobile: 1 } (or numbers / strings)
 *   rows: { desktop: 1, tablet: 1, mobile: 1 }
 *   Or shorthand number: span={{ col: 4, row: 2 }}
 * @param {'div' | 'a' | 'button'} [props.as='div'] - Semantic HTML tag or Next.js Link
 * @param {string} [props.href] - Destination URL if rendered as a link
 * @param {'none' | 'sm' | 'md' | 'lg'} [props.padding='md'] - Padding variant
 * @param {'none' | 'subtle' | 'lift' | 'border'} [props.hover='subtle'] - Flat hover interaction style
 * @param {string} [props.className] - Optional extra class names
 * @param {React.CSSProperties} [props.style] - Optional inline styles
 * @param {Function} [props.onClick] - Optional click handler
 */
export default function BentoCard({
  children,
  span = {},
  as = 'div',
  href,
  padding = 'md',
  hover = 'subtle',
  className = '',
  style = {},
  onClick,
  ...rest
}) {
  // Normalize span configuration supporting both span={{ cols: { desktop: 7 } }} and span={{ desktop: { cols: 7 } }}
  const desktopCols = span?.cols?.desktop ?? span?.desktop?.cols ?? span?.cols ?? span?.col ?? 4;
  const tabletCols = span?.cols?.tablet ?? span?.tablet?.cols ?? span?.tabletCol ?? 6;
  const mobileCols = span?.cols?.mobile ?? span?.mobile?.cols ?? span?.mobileCol ?? 1;

  const desktopRows = span?.rows?.desktop ?? span?.desktop?.rows ?? span?.rows ?? span?.row ?? 1;
  const tabletRows = span?.rows?.tablet ?? span?.tablet?.rows ?? span?.tabletRow ?? 1;
  const mobileRows = span?.rows?.mobile ?? span?.mobile?.rows ?? span?.mobileRow ?? 1;

  // Unique class identifier for responsive grid spans
  const spanStyle = {
    '--bento-col-desktop': `span ${desktopCols}`,
    '--bento-col-tablet': `span ${tabletCols}`,
    '--bento-col-mobile': `span ${mobileCols}`,
    '--bento-row-desktop': `span ${desktopRows}`,
    '--bento-row-tablet': `span ${tabletRows}`,
    '--bento-row-mobile': `span ${mobileRows}`,
  };

  // Padding scale
  const paddingMap = {
    none: '0px',
    sm: '16px',
    md: '24px',
    lg: '36px',
  };

  const baseCardStyle = {
    background: 'var(--color-panel, #1C1F2B)',
    border: '1px solid var(--border-subtle, rgba(237, 234, 224, 0.08))',
    borderRadius: 'var(--radius-bento, 20px)',
    padding: paddingMap[padding] || paddingMap.md,
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'border-color 0.25s ease, background 0.25s ease, transform 0.2s ease',
    ...spanStyle,
    ...style,
  };

  const hoverClass = hover !== 'none' ? `bento-hover-${hover}` : '';

  if (as === 'a' && href) {
    const isInternal = href.startsWith('/') || href.startsWith('#');
    if (isInternal) {
      return (
        <Link
          href={href}
          className={`bento-card ${hoverClass} ${className}`.trim()}
          style={baseCardStyle}
          onClick={onClick}
          {...rest}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`bento-card ${hoverClass} ${className}`.trim()}
        style={baseCardStyle}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (as === 'button') {
    return (
      <button
        type="button"
        className={`bento-card ${hoverClass} ${className}`.trim()}
        style={{ ...baseCardStyle, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}
        onClick={onClick}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      className={`bento-card ${hoverClass} ${className}`.trim()}
      style={baseCardStyle}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  );
}
