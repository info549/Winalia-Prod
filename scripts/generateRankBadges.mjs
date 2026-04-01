import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(process.cwd());
const outputDir = path.join(projectRoot, 'apps/web/public/Ranks/PremiumBadges');
mkdirSync(outputDir, { recursive: true });

const hexPoints = [
  [512, 72],
  [872, 240],
  [872, 640],
  [512, 952],
  [152, 640],
  [152, 240],
];
const toPathString = (points) => `M${points.map(([x, y]) => `${x} ${y}`).join(' L ')} Z`;
const toPolygonPointsAttr = (points) => points.map(([x, y]) => `${x},${y}`).join(' ');
const hexPath = toPathString(hexPoints);
const innerHexPointsBase = [
  [512, 152],
  [804, 296],
  [804, 592],
  [512, 872],
  [220, 592],
  [220, 296],
];
const innerHexPath = toPathString(innerHexPointsBase);
const shieldInsetPointsBase = [
  [512, 212],
  [744, 332],
  [744, 556],
  [512, 788],
  [280, 556],
  [280, 332],
];
const shieldInsetPath = toPathString(shieldInsetPointsBase);
const topHighlightPointsBase = [
  [512, 72],
  [872, 240],
  [804, 274],
  [512, 144],
  [220, 274],
  [152, 240],
];
const topHighlightPath = toPathString(topHighlightPointsBase);
const bottomShadowPointsBase = [
  [152, 640],
  [512, 952],
  [872, 640],
  [804, 608],
  [512, 848],
  [220, 608],
];
const bottomShadowPath = toPathString(bottomShadowPointsBase);
const gemShadowEllipse = { cx: 512, cy: 690, rx: 170, ry: 58 };
const groundGlowEllipse = { cx: 512, cy: 840, rx: 260, ry: 80 };
const groundShadowEllipse = { cx: 512, cy: 900, rx: 220, ry: 45 };
const gemMainPath = 'M512 300 L644 464 L512 668 L380 464 Z';
const gemCorePath = 'M512 360 L584 460 L512 560 L440 460 Z';

const scaleAroundCenter = (scale, dx = 0, dy = 0) =>
  `translate(${512 + dx} ${512 + dy}) scale(${scale}) translate(${-512} ${-512})`;
const gemExtrudeTransforms = {
  back: scaleAroundCenter(1.04, 6, 8),
  mid: scaleAroundCenter(1.02, 3, 5),
  front: scaleAroundCenter(0.98, -2, -4),
};

const facetLayers = {
  0: () => '',
  1: (accent) => `
    <path d="M512 320 L592 440 L512 560" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.45" />
    <path d="M512 560 L432 440 L512 320" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.35" />
  `,
  2: (accent) => `
    ${facetLayers[1](accent)}
    <path d="M460 420 L564 420" stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity="0.35" />
    <path d="M480 500 L544 500" stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity="0.35" />
  `,
  3: (accent) => `
    ${facetLayers[2](accent)}
    <polygon points="512,360 536,420 512,480 488,420" fill="${accent}" opacity="0.25" />
    <path d="M512 360 L600 460 L512 560" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity="0.3" />
    <path d="M512 360 L424 460 L512 560" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity="0.3" />
  `,
  4: (accent) => `
    ${facetLayers[3](accent)}
    <circle cx="512" cy="460" r="110" stroke="${accent}" stroke-width="2" opacity="0.35" />
    <path d="M512 300 L612 460 L512 640 L412 460 Z" fill="${accent}" opacity="0.08" />
  `,
};

const ranks = [
  {
    id: 'bronze',
    label: 'BRONZE',
    metalStops: [
      { offset: '0%', color: '#3b1e10' },
      { offset: '45%', color: '#7a4b26' },
      { offset: '100%', color: '#c18b4c' },
    ],
    borderGlow: '#ffb474',
    borderShadow: '#1c0d06',
    gemStops: [
      { offset: '0%', color: '#3b160a' },
      { offset: '55%', color: '#9c431a' },
      { offset: '100%', color: '#f07b37' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#ffbd86' },
      { offset: '100%', color: '#c95628' },
    ],
    glowColor: '#ff9252',
    auraColor: 'rgba(255, 146, 82, 0.35)',
    plateStops: [
      { offset: '0%', color: '#4a2a16' },
      { offset: '100%', color: '#7c4a23' },
    ],
    accent: '#ffb86c',
    sparkColor: '#ffd6a8',
    facetComplexity: 0,
  },
  {
    id: 'silver',
    label: 'SILVER',
    metalStops: [
      { offset: '0%', color: '#1b1f2b' },
      { offset: '40%', color: '#7a8ea6' },
      { offset: '100%', color: '#dde8f6' },
    ],
    borderGlow: '#c9f5ff',
    borderShadow: '#0d101a',
    gemStops: [
      { offset: '0%', color: '#1b2b3c' },
      { offset: '60%', color: '#7fb4cf' },
      { offset: '100%', color: '#e6f9ff' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '100%', color: '#89cfff' },
    ],
    glowColor: '#a6d9ff',
    auraColor: 'rgba(166, 217, 255, 0.4)',
    plateStops: [
      { offset: '0%', color: '#2d333f' },
      { offset: '100%', color: '#515f72' },
    ],
    accent: '#c7f2ff',
    sparkColor: '#e9faff',
    facetComplexity: 1,
  },
  {
    id: 'gold',
    label: 'GOLD',
    metalStops: [
      { offset: '0%', color: '#3f2806' },
      { offset: '45%', color: '#c79b1f' },
      { offset: '100%', color: '#ffe677' },
    ],
    borderGlow: '#fff2b1',
    borderShadow: '#1e1200',
    gemStops: [
      { offset: '0%', color: '#3a2100' },
      { offset: '55%', color: '#f4b211' },
      { offset: '100%', color: '#ffe68b' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#fff7c2' },
      { offset: '100%', color: '#ffcc40' },
    ],
    glowColor: '#ffd676',
    auraColor: 'rgba(255, 214, 118, 0.45)',
    plateStops: [
      { offset: '0%', color: '#5b3d09' },
      { offset: '100%', color: '#997016' },
    ],
    accent: '#ffe8a3',
    sparkColor: '#fff5bf',
    facetComplexity: 2,
  },
  {
    id: 'platinum',
    label: 'PLATINUM',
    metalStops: [
      { offset: '0%', color: '#1d1b3a' },
      { offset: '40%', color: '#b0b5ff' },
      { offset: '100%', color: '#f6f7ff' },
    ],
    borderGlow: '#f0e9ff',
    borderShadow: '#0e0c1c',
    gemStops: [
      { offset: '0%', color: '#2b1f4a' },
      { offset: '55%', color: '#d2d4ff' },
      { offset: '100%', color: '#ffffff' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '100%', color: '#c7adff' },
    ],
    glowColor: '#d7c8ff',
    auraColor: 'rgba(215, 200, 255, 0.5)',
    plateStops: [
      { offset: '0%', color: '#2b2741' },
      { offset: '100%', color: '#5e5c8b' },
    ],
    accent: '#f8f3ff',
    sparkColor: '#ffffff',
    facetComplexity: 3,
  },
  {
    id: 'diamond',
    label: 'DIAMOND',
    metalStops: [
      { offset: '0%', color: '#05070f' },
      { offset: '35%', color: '#1a2b44' },
      { offset: '70%', color: '#5f7fa8' },
      { offset: '100%', color: '#cbe5ff' },
    ],
    borderGlow: '#8de4ff',
    borderShadow: '#010307',
    gemStops: [
      { offset: '0%', color: '#081324' },
      { offset: '60%', color: '#69caff' },
      { offset: '100%', color: '#f4ffff' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '100%', color: '#5dc2ff' },
    ],
    glowColor: '#6dd8ff',
    auraColor: 'rgba(109, 216, 255, 0.55)',
    plateStops: [
      { offset: '0%', color: '#111b2c' },
      { offset: '100%', color: '#2d4869' },
    ],
    accent: '#b3f0ff',
    sparkColor: '#e5fbff',
    facetComplexity: 4,
  },
  {
    id: 'master',
    label: 'MASTER',
    metalStops: [
      { offset: '0%', color: '#050109' },
      { offset: '35%', color: '#111026' },
      { offset: '70%', color: '#2c1d52' },
      { offset: '100%', color: '#6126a2' },
    ],
    borderGlow: '#c99bff',
    borderShadow: '#020104',
    gemStops: [
      { offset: '0%', color: '#190028' },
      { offset: '55%', color: '#7d2bba' },
      { offset: '100%', color: '#f19dff' },
    ],
    gemCoreStops: [
      { offset: '0%', color: '#ffffff' },
      { offset: '100%', color: '#c067ff' },
    ],
    glowColor: '#d78cff',
    auraColor: 'rgba(215, 140, 255, 0.6)',
    plateStops: [
      { offset: '0%', color: '#180827' },
      { offset: '100%', color: '#3e1c61' },
    ],
    accent: '#ffcbff',
    sparkColor: '#ffd6ff',
    facetComplexity: 4,
    extraAura: true,
  },
];

const buildStops = (stops) => stops
  .map(({ offset, color }) => `<stop offset="${offset}" stop-color="${color}" />`)
  .join('\n');

const buildFacetDetail = (rank) => {
  const complexity = Math.min(rank.facetComplexity ?? 0, 4);
  const builder = facetLayers[complexity];
  return builder ? builder(rank.accent) : '';
};

const buildSparkles = (rank) => {
  const sparkles = [
    { cx: 360, cy: 360, r: 6 },
    { cx: 670, cy: 330, r: 5 },
    { cx: 620, cy: 540, r: 4 },
    { cx: 420, cy: 520, r: 3 },
    { cx: 512, cy: 260, r: 4 },
    { cx: 842, cy: 420, r: 5 },
    { cx: 182, cy: 480, r: 4 },
  ];
  return sparkles
    .map(({ cx, cy, r }) => `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${rank.sparkColor}" opacity="0.65">
        <animate attributeName="opacity" values="0.25;0.9;0.25" dur="4s" repeatCount="indefinite" begin="${(cx + cy) % 3}s" />
      </circle>
    `)
    .join('\n');
};

const buildBadgeMarkup = (rank) => `
  <defs>
    <linearGradient id="${rank.id}-metal" x1="0%" y1="0%" x2="100%" y2="100%">
      ${buildStops(rank.metalStops)}
    </linearGradient>
    <linearGradient id="${rank.id}-inner-metal" x1="0%" y1="0%" x2="100%" y2="100%">
      ${buildStops(rank.metalStops.map((stop) => ({ ...stop, color: stop.color + 'CC' })))}
    </linearGradient>
    <radialGradient id="${rank.id}-gem" cx="50%" cy="45%" r="55%">
      ${buildStops(rank.gemStops)}
    </radialGradient>
    <radialGradient id="${rank.id}-gem-core" cx="50%" cy="50%" r="60%">
      ${buildStops(rank.gemCoreStops)}
    </radialGradient>
    <radialGradient id="${rank.id}-bg" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${rank.glowColor}" stop-opacity="0.4" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <radialGradient id="${rank.id}-ground-glow" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="${rank.glowColor}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <radialGradient id="${rank.id}-ground-shadow" cx="50%" cy="50%" r="80%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.65" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <linearGradient id="${rank.id}-gem-edge" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45" />
      <stop offset="50%" stop-color="transparent" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.45" />
    </linearGradient>
    <linearGradient id="${rank.id}-rim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
      <stop offset="45%" stop-color="transparent" />
      <stop offset="55%" stop-color="transparent" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.35" />
    </linearGradient>
    <linearGradient id="${rank.id}-highlight" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85" />
      <stop offset="60%" stop-color="#ffffff" stop-opacity="0.05" />
      <stop offset="100%" stop-color="transparent" />
    </linearGradient>
    <linearGradient id="${rank.id}-base-shadow" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="transparent" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.55" />
    </linearGradient>
    <radialGradient id="${rank.id}-gem-shadow" cx="50%" cy="60%" r="60%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.45" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <radialGradient id="${rank.id}-gem-spec" cx="40%" cy="30%" r="35%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
    <filter id="${rank.id}-shadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="25" stdDeviation="25" flood-color="${rank.borderShadow}" flood-opacity="0.8" />
    </filter>
    <filter id="${rank.id}-gem-bloom" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <g filter="url(#${rank.id}-shadow)">
    <ellipse cx="${groundGlowEllipse.cx}" cy="${groundGlowEllipse.cy}" rx="${groundGlowEllipse.rx}" ry="${groundGlowEllipse.ry}" fill="url(#${rank.id}-ground-glow)" opacity="0.6" />
    <ellipse cx="${groundShadowEllipse.cx}" cy="${groundShadowEllipse.cy}" rx="${groundShadowEllipse.rx}" ry="${groundShadowEllipse.ry}" fill="url(#${rank.id}-ground-shadow)" opacity="0.45" />
    <path d="${hexPath}" fill="url(#${rank.id}-metal)" stroke="${rank.borderGlow}" stroke-width="18" />
    <path d="${hexPath}" fill="none" stroke="url(#${rank.id}-rim)" stroke-width="8" opacity="0.8" />
    <path d="${innerHexPath}" fill="url(#${rank.id}-inner-metal)" stroke="${rank.borderGlow}" stroke-opacity="0.35" stroke-width="8" />
    <path d="${shieldInsetPath}" fill="rgba(0,0,0,0.35)" stroke="${rank.borderGlow}" stroke-opacity="0.15" stroke-width="6" />
    <path d="${topHighlightPath}" fill="url(#${rank.id}-highlight)" opacity="0.4" />
    <path d="${bottomShadowPath}" fill="url(#${rank.id}-base-shadow)" opacity="0.55" />
    <circle cx="512" cy="460" r="230" fill="url(#${rank.id}-bg)" />
    ${rank.extraAura ? `<circle cx="512" cy="460" r="270" stroke="${rank.auraColor}" stroke-width="22" opacity="0.4" />` : ''}
  </g>

  <g filter="url(#${rank.id}-gem-bloom)">
    <ellipse cx="${gemShadowEllipse.cx}" cy="${gemShadowEllipse.cy}" rx="${gemShadowEllipse.rx}" ry="${gemShadowEllipse.ry}" fill="url(#${rank.id}-gem-shadow)" transform="rotate(-5 512 690)" opacity="0.45" />
    <g opacity="0.4">
      <path d="${gemMainPath}" fill="${rank.borderGlow}" transform="${gemExtrudeTransforms.back}" opacity="0.15" />
      <path d="${gemMainPath}" fill="rgba(0,0,0,0.75)" transform="${gemExtrudeTransforms.mid}" opacity="0.35" />
      <path d="${gemMainPath}" fill="${rank.borderGlow}" transform="${gemExtrudeTransforms.front}" opacity="0.25" />
    </g>
    <path d="${gemMainPath}" fill="url(#${rank.id}-gem)" stroke="${rank.borderGlow}" stroke-opacity="0.5" stroke-width="6" />
    <path d="${gemMainPath}" fill="none" stroke="url(#${rank.id}-gem-edge)" stroke-width="4" opacity="0.65" />
    <path d="${gemCorePath}" fill="url(#${rank.id}-gem-core)" opacity="0.92" />
    <path d="${gemMainPath}" fill="url(#${rank.id}-gem-spec)" opacity="0.4" />
    ${buildFacetDetail(rank)}
    ${buildSparkles(rank)}
  </g>

  <g opacity="0.45">
    <path d="M512 120 L552 160 L512 200 L472 160 Z" fill="${rank.borderGlow}" />
    <path d="M872 420 L904 460 L872 500" stroke="${rank.borderGlow}" stroke-width="6" stroke-linecap="round" />
    <path d="M152 420 L120 460 L152 500" stroke="${rank.borderGlow}" stroke-width="6" stroke-linecap="round" />
  </g>

`;

const buildSingleSVG = (rank) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1024" height="1024" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${buildBadgeMarkup(rank)}
</svg>
`;

const compositeSpacing = 80;
const compositeWidth = ranks.length * 1024 + (ranks.length - 1) * compositeSpacing;
const compositeHeight = 1220;

const buildComposite = () => {
  const badgeGroups = ranks
    .map((rank, index) => `
      <g transform="translate(${index * (1024 + compositeSpacing)}, 0)">
        ${buildBadgeMarkup(rank)}
      </g>
    `)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${compositeWidth}" height="${compositeHeight}" viewBox="0 0 ${compositeWidth} ${compositeHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="${compositeWidth}" height="${compositeHeight}" fill="transparent" />
  ${badgeGroups}
</svg>
`;
};

ranks.forEach((rank) => {
  const svg = buildSingleSVG(rank);
  const outputPath = path.join(outputDir, `${rank.label.toLowerCase()}.svg`);
  writeFileSync(outputPath, svg, 'utf8');
});

const compositeSVG = buildComposite();
writeFileSync(path.join(outputDir, 'premium-rank-badges.svg'), compositeSVG, 'utf8');

console.log(`Generated ${ranks.length} premium rank badges in ${outputDir}`);
