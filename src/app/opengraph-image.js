import { ImageResponse } from 'next/og';

export const alt = 'Het Kikani — Aspiring AI/ML Engineer | Data Science';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0C0D10',
          padding: '72px 84px',
          color: '#EDEAE0',
          border: '1px solid rgba(237, 234, 224, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 20,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(237, 234, 224, 0.62)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: '#C4933E',
              }}
            />
            <span>Ahmedabad, India</span>
          </div>
          <span style={{ color: '#C4933E' }}>hetkikani.vercel.app</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.0,
              display: 'flex',
            }}
          >
            <span>Het Kikani</span>
            <span style={{ color: '#C4933E' }}>.</span>
          </div>

          <div
            style={{
              width: 72,
              height: 2,
              backgroundColor: 'rgba(196, 147, 62, 0.6)',
            }}
          />

          <div
            style={{
              fontSize: 32,
              color: '#C4933E',
              letterSpacing: '-0.01em',
            }}
          >
            Aspiring AI/ML Engineer | Data Science
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(237, 234, 224, 0.12)',
            paddingTop: 24,
            fontSize: 18,
            color: 'rgba(237, 234, 224, 0.62)',
            letterSpacing: '0.06em',
          }}
        >
          <span>Machine Learning · Deep Learning · Computer Vision · Full-Stack</span>
          <span>12 Case Studies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
