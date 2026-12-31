import React from 'react';

/**
 * Clean monochrome icons styled at #EDEAE0 at 70% opacity.
 * No multicolor logos, no glows.
 */
const iconProps = {
  viewBox: "0 0 24 24",
  width: "15",
  height: "15",
  fill: "none",
  stroke: "#EDEAE0",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { opacity: 0.7 }
};

export const MonochromeIcons = {
  Python: (
    <svg {...iconProps}>
      <path d="M12 2C6.5 2 6.5 4.5 6.5 4.5V7.5H12V8.25H4.25C4.25 8.25 2 8.25 2 13.75C2 19.25 4.25 19.25 4.25 19.25H6.5V16.5C6.5 16.5 6.5 13.5 9.5 13.5H15.5C15.5 13.5 17.5 13.5 17.5 11.25V5.75C17.5 5.75 17.5 2 12 2Z" />
      <path d="M12 22C17.5 22 17.5 19.5 17.5 19.5V16.5H12V15.75H19.75C19.75 15.75 22 15.75 22 10.25C22 4.75 19.75 4.75 19.75 4.75H17.5V7.5C17.5 7.5 17.5 10.5 14.5 10.5H8.5C8.5 10.5 6.5 10.5 6.5 12.75V18.25C6.5 18.25 6.5 22 12 22Z" />
    </svg>
  ),
  Pandas: (
    <svg {...iconProps}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 10h16M10 4v16" />
    </svg>
  ),
  NumPy: (
    <svg {...iconProps}>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </svg>
  ),
  XGBoost: (
    <svg {...iconProps}>
      <path d="M12 3v5M12 8l-6 6M12 8l6 6M6 14l-2 6M6 14l3 6M18 14l-3 6M18 14l2 6" />
    </svg>
  ),
  SHAP: (
    <svg {...iconProps}>
      <path d="M4 12h16M8 7v10M16 5v14M12 9v6" />
    </svg>
  ),
  NLP: (
    <svg {...iconProps}>
      <path d="M4 6h16M4 12h10M4 18h14" />
    </svg>
  ),
  ComputerVision: (
    <svg {...iconProps}>
      <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  DeepLearning: (
    <svg {...iconProps}>
      <circle cx="5" cy="7" r="2" />
      <circle cx="5" cy="17" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="7" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M7 8l3.2 2.8M7 16l3.2-2.8M13.8 10.8L17 8M13.8 13.2L17 16" />
    </svg>
  ),
  FastAPI: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M13 7l-4 6h5l-2 5 6-7h-5z" />
    </svg>
  ),
  Flask: (
    <svg {...iconProps}>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
    </svg>
  ),
  Streamlit: (
    <svg {...iconProps}>
      <path d="M4 18l4-8 4 5 4-9 4 12" />
    </svg>
  ),
  React: (
    <svg {...iconProps}>
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(0 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(60 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="#EDEAE0" style={{ opacity: 0.7 }} />
    </svg>
  ),
  Node: (
    <svg {...iconProps}>
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
      <path d="M12 2v20M4 7l8 5 8-5" />
    </svg>
  ),
  HTML: (
    <svg {...iconProps}>
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
    </svg>
  ),
  CSS: (
    <svg {...iconProps}>
      <path d="M5 4h14l-1.5 14L12 20l-5.5-2L5 4z" />
    </svg>
  ),
  JavaScript: (
    <svg {...iconProps}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M10 10v5a1.5 1.5 0 0 1-3 0M14 14.5c0 .8.7 1.5 1.5 1.5s1.5-.6 1.5-1.3c0-1.7-3-1.2-3-2.9 0-.7.6-1.3 1.4-1.3.8 0 1.4.5 1.5 1.2" />
    </svg>
  ),
  Java: (
    <svg {...iconProps}>
      <path d="M6 10h10v5a5 5 0 0 1-10 0v-5zM16 11h2a2 2 0 0 1 0 4h-2M5 20h12" />
      <path d="M9 5c0 1.5 2 1.5 2 3M13 4c0 1.5 1.5 1.5 1.5 3" />
    </svg>
  ),
  C: (
    <svg {...iconProps}>
      <path d="M16 8a6 6 0 1 0 0 8" />
    </svg>
  ),
  SQL: (
    <svg {...iconProps}>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </svg>
  ),
  MongoDB: (
    <svg {...iconProps}>
      <path d="M12 3c3.5 4 5 7.5 5 11a5 5 0 0 1-10 0c0-3.5 1.5-7 5-11z" />
      <path d="M12 9v12" />
    </svg>
  )
};

/**
 * Resume skill groupings.
 */
export const buildGroups = [
  {
    category: "Data & ML",
    sentence: "I clean data and engineer features in Pandas, train XGBoost, LSTM and transfer-learning models, and use SHAP to explain what a model learned.",
    tools: [
      { name: "Python", icon: MonochromeIcons.Python },
      { name: "Pandas", icon: MonochromeIcons.Pandas },
      { name: "NumPy", icon: MonochromeIcons.NumPy },
      { name: "XGBoost", icon: MonochromeIcons.XGBoost },
      { name: "SHAP", icon: MonochromeIcons.SHAP },
      { name: "NLP", icon: MonochromeIcons.NLP },
      { name: "Computer Vision", icon: MonochromeIcons.ComputerVision },
      { name: "Deep Learning", icon: MonochromeIcons.DeepLearning }
    ]
  },
  {
    category: "Serving & apps",
    sentence: "I wrap models in FastAPI or Flask services and Streamlit dashboards, and build full-stack apps with React, Node and MongoDB.",
    tools: [
      { name: "FastAPI", icon: MonochromeIcons.FastAPI },
      { name: "Flask", icon: MonochromeIcons.Flask },
      { name: "Streamlit", icon: MonochromeIcons.Streamlit },
      { name: "React.js", icon: MonochromeIcons.React },
      { name: "Node.js", icon: MonochromeIcons.Node },
      { name: "HTML", icon: MonochromeIcons.HTML },
      { name: "CSS", icon: MonochromeIcons.CSS },
      { name: "JavaScript", icon: MonochromeIcons.JavaScript }
    ]
  },
  {
    category: "Languages & databases",
    sentence: "Python is my main language; I also use Java and C, and work with SQL and MongoDB.",
    tools: [
      { name: "Python", icon: MonochromeIcons.Python },
      { name: "Java", icon: MonochromeIcons.Java },
      { name: "C", icon: MonochromeIcons.C },
      { name: "SQL", icon: MonochromeIcons.SQL },
      { name: "MongoDB", icon: MonochromeIcons.MongoDB }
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
              marginBottom: '12px'
            }}
          >
            How I Build
          </div>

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
                </div>
                <p className="font-sans" style={{ fontSize: '12px', color: 'var(--text-secondary, rgba(237, 234, 224, 0.72))', lineHeight: '1.45', margin: '0 0 6px 0' }}>
                  {group.sentence}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Full version for /about page
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', width: '100%' }}>
      {buildGroups.map((group) => (
        <div
          key={group.category}
          style={{
            background: 'var(--color-raised, #242838)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '14px',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div>
            <h3 className="font-serif" style={{ fontSize: '18px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '10px', marginTop: 0 }}>
              {group.category}
            </h3>
            <p className="font-sans" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
              {group.sentence}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px' }}>
            {group.tools.map((tool) => (
              <div
                key={tool.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 9px',
                  borderRadius: '6px',
                  background: 'var(--color-panel, #1C1F2B)',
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
  );
}
