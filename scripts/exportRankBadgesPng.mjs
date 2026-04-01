import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = path.resolve(process.cwd());
const svgDir = path.join(projectRoot, 'apps/web/public/Ranks/PremiumBadges');
const pngDir = path.join(svgDir, 'png');
mkdirSync(pngDir, { recursive: true });

const svgFiles = readdirSync(svgDir).filter((file) => file.endsWith('.svg'));

const densityForFile = (file) => (file === 'premium-rank-badges.svg' ? 200 : 320);

const toOutputName = (file) => `${path.parse(file).name}.png`;

async function convertSvgToPng(file) {
  const inputPath = path.join(svgDir, file);
  const outputPath = path.join(pngDir, toOutputName(file));
  const svgBuffer = readFileSync(inputPath);

  await sharp(svgBuffer, { density: densityForFile(file) })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);

  return outputPath;
}

(async () => {
  try {
    if (!svgFiles.length) {
      console.warn('No SVG badges found to export.');
      return;
    }

    for (const file of svgFiles) {
      const outputPath = await convertSvgToPng(file);
      console.log(`Exported ${file} -> ${path.relative(projectRoot, outputPath)}`);
    }

    console.log('PNG exports complete.');
  } catch (error) {
    console.error('Failed to export badges:', error);
    process.exit(1);
  }
})();
