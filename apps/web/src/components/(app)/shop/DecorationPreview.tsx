'use client';

import { memo, type CSSProperties } from 'react';

export type DecorationVariant = 'aurora-orbit' | 'ember-core' | 'electric-storm' | 'ocean-tide';

const DECORATION_AVATAR_IMAGES: Record<DecorationVariant, string> = {
  'aurora-orbit': encodeURI('/Avatars/Legendary/Shakira.png'),
  'ember-core': encodeURI('/Avatars/Legendary/McGregor.png'),
  'electric-storm': encodeURI('/Avatars/Epic/ChatGPT Image 11 avr. 2025, 10_09_22.png'),
  'ocean-tide': encodeURI('/Avatars/Legendary/Kendrick Lamar.png'),
};

function DecorationPreview({ variant = 'aurora-orbit' }: { variant?: DecorationVariant }) {
  const avatarImage = DECORATION_AVATAR_IMAGES[variant] ?? DECORATION_AVATAR_IMAGES['aurora-orbit'];
  const avatarLayerStyle = {
    '--avatar-image': `url('${avatarImage}')`,
  } as CSSProperties & Record<'--avatar-image', string>;

  return (
    <div className="decoration-card">
      <div className={`scene ${variant}`}>
        <span className="ring base" />
        <span className="ring aura" />
        <span className="ring particles" />
        <span className="ring highlight" />
        <span className="avatar-layer" aria-hidden style={avatarLayerStyle} />
      </div>
      <style jsx>{`
        .decoration-card {
          position: relative;
          aspect-ratio: 1 / 1;
          width: 100%;
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: radial-gradient(circle at 20% 20%, rgba(40, 45, 80, 0.4), rgba(7, 8, 18, 0.9));
          padding: 12px;
          overflow: hidden;
        }

        .scene {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 18px;
          background: radial-gradient(circle, rgba(6, 8, 20, 0.9), rgba(2, 3, 10, 0.95));
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .avatar-layer {
          position: absolute;
          inset: 18%;
          border-radius: 999px;
          background-image: var(--avatar-image, url('/Avatars/Legendary/Neymar.png'));
          background-size: cover;
          background-position: center;
          filter: saturate(1.05) brightness(1) contrast(1.02);
          opacity: 0.98;
          box-shadow: inset 0 0 35px rgba(0, 0, 0, 0.45), 0 0 12px rgba(0, 0, 0, 0.25);
        }

        .scene::after {
          content: '';
          position: absolute;
          inset: 8px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.05), transparent 60%);
          filter: blur(8px);
          opacity: 0.5;
        }

        .ring {
          position: absolute;
          border-radius: 999px;
          inset: 16%;
          filter: blur(0.3px);
        }

        .ring.particles {
          inset: 10%;
          filter: blur(3px);
          opacity: 0.6;
        }

        .ring.highlight {
          inset: 32%;
          filter: blur(6px);
          opacity: 0.8;
        }

        @keyframes orbit-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shimmer-loop {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }

        @keyframes ember-pulse {
          0% { box-shadow: 0 0 30px rgba(255, 112, 23, 0.35); }
          50% { box-shadow: 0 0 55px rgba(255, 150, 40, 0.65); }
          100% { box-shadow: 0 0 30px rgba(255, 112, 23, 0.35); }
        }

        @keyframes starlight-trace {
          0% { background-position: 0% 50%; opacity: 0.2; }
          50% { background-position: 100% 50%; opacity: 0.8; }
          100% { background-position: 0% 50%; opacity: 0.2; }
        }

        .scene.aurora-orbit .ring.base {
          border: 2px solid transparent;
          background: conic-gradient(from 0deg, #46a4ff, #c85bff, #ff8ae2, #46a4ff);
          filter: blur(0.4px);
          animation: orbit-sweep 7s linear infinite;
        }

        .scene.aurora-orbit .ring.aura {
          inset: 10%;
          background: radial-gradient(circle, rgba(87, 164, 255, 0.45), transparent 70%);
          box-shadow: 0 0 55px rgba(83, 154, 255, 0.65), 0 0 30px rgba(200, 91, 255, 0.45);
        }

        .scene.aurora-orbit .ring.particles {
          background: radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.8), transparent 45%),
            radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.7), transparent 35%);
          animation: shimmer-loop 2.8s ease-in-out infinite;
        }

        .scene.aurora-orbit .ring.highlight {
          background: radial-gradient(circle, rgba(255, 255, 255, 0.9), transparent 60%);
          opacity: 0.45;
        }

        .scene.ember-core .ring.base {
          border: 2px solid transparent;
          background: conic-gradient(from 0deg, #ffcf5a, #ff7133, #ff3c00, #ffcf5a);
          filter: blur(1px);
          animation: orbit-sweep 5s linear infinite;
        }

        .scene.ember-core .ring.aura {
          inset: 12%;
          background: radial-gradient(circle, rgba(255, 90, 15, 0.5), transparent 70%);
          animation: ember-pulse 2.2s ease-in-out infinite;
        }

        .scene.ember-core .ring.particles {
          background: radial-gradient(circle at 20% 40%, rgba(255, 198, 105, 0.9), transparent 50%),
            radial-gradient(circle at 75% 60%, rgba(255, 130, 40, 0.7), transparent 30%);
          filter: blur(1px);
          opacity: 0.85;
        }

        .scene.ember-core .ring.highlight {
          inset: 34%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.65), transparent 65%);
          opacity: 0.4;
        }

        .scene.electric-storm .ring.base {
          border: 2px solid transparent;
          background: conic-gradient(from 90deg, #00f7ff, #74a4ff, #00f7ff, #ffffff, #00f7ff);
          filter: blur(0.6px);
          animation: orbit-sweep 4.5s linear infinite;
        }

        .scene.electric-storm .ring.aura {
          inset: 14%;
          background: radial-gradient(circle, rgba(0, 255, 255, 0.35), transparent 70%);
          box-shadow: 0 0 40px rgba(0, 255, 255, 0.6);
          animation: shimmer-loop 1.4s ease-in-out infinite;
        }

        .scene.electric-storm .ring.particles {
          background:
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), transparent 40%),
            radial-gradient(circle at 70% 70%, rgba(117, 219, 255, 0.8), transparent 35%),
            radial-gradient(circle at 50% 10%, rgba(0, 255, 255, 0.8), transparent 30%);
          filter: blur(1px);
          opacity: 0.85;
        }

        .scene.electric-storm .ring.highlight {
          inset: 24%;
          border: 1px dashed rgba(180, 255, 255, 0.7);
          box-shadow: 0 0 20px rgba(0, 255, 255, 0.65);
        }

        .scene.ocean-tide .ring.base {
          border: 2px solid transparent;
          background: conic-gradient(from 270deg, #64d8ff, #0074ff, #00f2ff, #64d8ff);
          filter: blur(0.5px);
          animation: orbit-sweep 6s linear infinite;
        }

        .scene.ocean-tide .ring.aura {
          inset: 15%;
          background: radial-gradient(circle, rgba(0, 139, 255, 0.35), transparent 70%);
          box-shadow: 0 0 45px rgba(0, 166, 255, 0.55);
        }

        .scene.ocean-tide .ring.particles {
          background:
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent 40%),
            radial-gradient(circle at 70% 70%, rgba(99, 214, 255, 0.75), transparent 35%),
            radial-gradient(circle at 50% 15%, rgba(74, 216, 255, 0.7), transparent 30%);
          opacity: 0.8;
          animation: shimmer-loop 3.2s ease-in-out infinite;
        }

        .scene.ocean-tide .ring.highlight {
          inset: 27%;
          border: 1px solid rgba(172, 239, 255, 0.6);
          filter: blur(3px);
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
}

export default memo(DecorationPreview);
