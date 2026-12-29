import { ImageResponse } from 'next/og';

export const alt = 'Cyrus Mante | AI Engineer & Data Scientist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#09090b',
          color: '#fafafa',
          fontFamily: 'monospace',
        }}
      >
        <div style={{ fontSize: 72 }}>&lt;Cyrus Mante&gt;</div>
        <div style={{ fontSize: 36, color: '#a1a1aa', marginTop: 24 }}>//ai engineer &amp; data scientist</div>
        <div style={{ fontSize: 28, color: '#4ade80', marginTop: 48 }}>mattekudacy.is-a.dev</div>
      </div>
    ),
    size,
  );
}
