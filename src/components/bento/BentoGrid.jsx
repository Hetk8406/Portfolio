import React from 'react';

/**
 * BentoGrid Component
 * Standard 12-column grid on desktop, 6 on tablet, 1 on mobile.
 * Gap: 14px, Max-Width: 1200px. Flat, modern layout architecture.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {React.CSSProperties} [props.style]
 * @param {string} [props.id]
 */
export default function BentoGrid({
  children,
  className = '',
  style = {},
  id,
  ...rest
}) {
  return (
    <div
      id={id}
      className={`bento-grid ${className}`.trim()}
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
