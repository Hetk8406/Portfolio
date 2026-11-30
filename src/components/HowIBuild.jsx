import React from 'react';

/**
 * Clean monochrome icons styled at #EDEAE0 at 70% opacity.
 * No multicolor logos, no glows.
 */
export const MonochromeIcons = {
  Python: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <path d="M12 2C6.5 2 6.5 4.5 6.5 4.5V7.5H12V8.25H4.25C4.25 8.25 2 8.25 2 13.75C2 19.25 4.25 19.25 4.25 19.25H6.5V16.5C6.5 16.5 6.5 13.5 9.5 13.5H15.5C15.5 13.5 17.5 13.5 17.5 11.25V5.75C17.5 5.75 17.5 2 12 2Z" />
      <path d="M12 22C17.5 22 17.5 19.5 17.5 19.5V16.5H12V15.75H19.75C19.75 15.75 22 15.75 22 10.25C22 4.75 19.75 4.75 19.75 4.75H17.5V7.5C17.5 7.5 17.5 10.5 14.5 10.5H8.5C8.5 10.5 6.5 10.5 6.5 12.75V18.25C6.5 18.25 6.5 22 12 22Z" />
    </svg>
  ),
  Pandas: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M7 12h10" />
    </svg>
  ),
  ScikitLearn: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8.5 8.5l7 7M8 6h8M6 8v8" />
    </svg>
  ),
  Jupyter: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <ellipse cx="12" cy="12" rx="9" ry="4.5" />
      <circle cx="6" cy="9" r="1.5" fill="#EDEAE0" style={{ opacity: 0.7 }} />
      <circle cx="18" cy="15" r="1.5" fill="#EDEAE0" style={{ opacity: 0.7 }} />
    </svg>
  ),
  Nextjs: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 16V8l7.5 9.5" />
      <path d="M15 8v4" />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(0 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(60 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="#EDEAE0" style={{ opacity: 0.7 }} />
    </svg>
  ),
  Node: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
      <path d="M12 2v20M4 7l8 5 8-5" />
    </svg>
  ),
  FastAPI: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M13 7l-4 6h5l-2 5 6-7h-5z" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="9" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M6 8v8M8 6h5a5 5 0 0 1 5 5v0" />
    </svg>
  ),
  VSCode: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <path d="M16 2l5 3v14l-5 3-9-7.5L3 18l-1-1V7l1-1 4 3.5L16 2z" />
      <path d="M16 6.5L9.5 12 16 17.5" />
    </svg>
  ),
  Terminal: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#EDEAE0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 9l3 3-3 3M13 15h4" />
    </svg>
  )
};

/**
 * Truthful, plain-English tool groupings based directly on repositories in userProfileData.json.
 */
export const buildGroups = [
  {
    category: "Data & ML",
    sentence: "I use Python, Pandas, and scikit-learn in Jupyter notebooks to clean datasets, engineer domain features, and train baseline regression and classification models.",
    tools: [
      { name: "Python", icon: MonochromeIcons.Python },
      { name: "Pandas", icon: MonochromeIcons.Pandas },
      { name: "scikit-learn", icon: MonochromeIcons.ScikitLearn },
      { name: "Jupyter", icon: MonochromeIcons.Jupyter }
    ]
  },
  {
    category: "Application layer",
    sentence: "I build responsive web clients with Next.js and React, and wire backend endpoints using Node and FastAPI to serve predictive model outputs over REST APIs.",
    tools: [
      { name: "Next.js", icon: MonochromeIcons.Nextjs },
      { name: "React", icon: MonochromeIcons.React },
      { name: "Node", icon: MonochromeIcons.Node },
      { name: "FastAPI", icon: MonochromeIcons.FastAPI }
    ]
  },
  {
    category: "Tools & Environment",
    sentence: "I track changes with Git across feature branches, manage code in VS Code, and automate scripts from the terminal.",
    tools: [
      { name: "Git", icon: MonochromeIcons.Git },
      { name: "VS Code", icon: MonochromeIcons.VSCode },
      { name: "Terminal", icon: MonochromeIcons.Terminal }
    ]
  }
];

export default function HowIBuild({ variant = 'compact' }) {
  if (variant === 'compact') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', justifyContent: 'space-between' }}>
        <div>
          <div
            className="font-sans"
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: 'var(--color-secondary, #5B7B9A)',
              letterSpacing: '0.08em',
              fontVariantCaps: 'all-small-caps',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            How I Build — Architecture &amp; Tooling
          </div>
          <h3
            className="font-serif"
            style={{
              fontSize: '20px',
              color: 'var(--color-text, #EDEAE0)',
              fontWeight: '400',
              marginBottom: '14px',
              lineHeight: '1.25'
            }}
          >
            Tooling Grounded in Repositories
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {buildGroups.map((group) => (
              <div key={group.category} style={{ borderLeft: '2px solid var(--border-subtle)', paddingLeft: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text, #EDEAE0)',
                      fontWeight: '600',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase'
                    }}
                  >
                    {group.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {group.tools.map((tool) => (
                      <span key={tool.name} title={tool.name} style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        {tool.icon}
                        <span className="font-sans" style={{ fontSize: '11px', color: 'rgba(237, 234, 224, 0.7)' }}>
                          {tool.name}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-sans" style={{ fontSize: '12px', color: 'var(--text-secondary, rgba(237, 234, 224, 0.72))', lineHeight: '1.45', margin: 0 }}>
                  {group.sentence}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="font-mono"
          style={{
            fontSize: '10.5px',
            color: 'var(--color-text-muted)',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '8px'
          }}
        >
          Tools verified directly against active codebase repositories
        </div>
      </div>
    );
  }

  // Full version for /about page
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
      <div style={{ textAlign: 'left', maxWidth: '720px' }}>
        <span className="section-tag" style={{ marginBottom: '12px' }}>Tooling & Practices</span>
        <h2 className="font-heading" style={{ fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: '1.15', marginBottom: '12px', color: 'var(--text-primary)' }}>
          How I Build
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: '1.6', fontWeight: '300' }}>
          Tools and frameworks grouped by their practical role across repositories, with monochrome tooling indicators.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {buildGroups.map((group) => (
          <div
            key={group.category}
            style={{
              background: 'var(--color-panel, #1C1F2B)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-bento, 20px)',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px'
            }}
          >
            <div>
              <div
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
                {group.category}
              </div>
              <h3 className="font-serif" style={{ fontSize: '19px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '12px' }}>
                {group.category}
              </h3>
              <p className="font-sans" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {group.sentence}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              {group.tools.map((tool) => (
                <div
                  key={tool.name}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    background: 'var(--color-raised, #242838)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  {tool.icon}
                  <span className="font-sans" style={{ fontSize: '12px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400' }}>
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
