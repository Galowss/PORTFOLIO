// BgGif.tsx
'use client';

export default function BgGif() {
  return (
    <img
      src="/bwkoi-1.gif"
      alt="Background GIF"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        objectFit: 'cover',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.25,
      }}
      aria-hidden="true"
    />
  );
}
