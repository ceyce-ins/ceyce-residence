import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const logoPath = path.join(publicDir, 'images', 'logo.png');
const canvasSize = 512;
const navy = '#082f52';

const variants = {
  standard: {
    card: { x: 44, y: 44, size: 424, radius: 68 },
    logoWidth: 326,
    shadow: { dy: 14, blur: 16, opacity: 0.34 },
  },
  maskable: {
    card: { x: 62, y: 62, size: 388, radius: 72 },
    logoWidth: 284,
    shadow: { dy: 10, blur: 13, opacity: 0.28 },
  },
};

const standardTargets = [
  ['pwa-icon-512.png', 512],
  ['pwa-icon-192.png', 192],
  ['android-icon-36x36.png', 36],
  ['android-icon-48x48.png', 48],
  ['android-icon-72x72.png', 72],
  ['android-icon-96x96.png', 96],
  ['android-icon-144x144.png', 144],
  ['android-icon-192x192.png', 192],
  ['apple-icon.png', 192],
  ['apple-icon-precomposed.png', 192],
  ['apple-icon-57x57.png', 57],
  ['apple-icon-60x60.png', 60],
  ['apple-icon-72x72.png', 72],
  ['apple-icon-76x76.png', 76],
  ['apple-icon-114x114.png', 114],
  ['apple-icon-120x120.png', 120],
  ['apple-icon-144x144.png', 144],
  ['apple-icon-152x152.png', 152],
  ['apple-icon-180x180.png', 180],
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['favicon-96x96.png', 96],
  ['ms-icon-70x70.png', 70],
  ['ms-icon-144x144.png', 144],
  ['ms-icon-150x150.png', 150],
  ['ms-icon-310x310.png', 310],
];

const maskableTargets = [
  ['pwa-maskable-512.png', 512],
  ['pwa-maskable-192.png', 192],
];

const createMaster = async ({ card, logoWidth, shadow }) => {
  const logo = await sharp(logoPath)
    .resize({ width: logoWidth, fit: 'inside' })
    .png()
    .toBuffer();
  const logoMetadata = await sharp(logo).metadata();
  const logoLeft = Math.round((canvasSize - (logoMetadata.width ?? logoWidth)) / 2);
  const logoTop = Math.round((canvasSize - (logoMetadata.height ?? logoWidth)) / 2);
  const cardLayer = Buffer.from(`
    <svg width="${canvasSize}" height="${canvasSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="${shadow.dy}" stdDeviation="${shadow.blur}" flood-color="#021827" flood-opacity="${shadow.opacity}" />
        </filter>
      </defs>
      <rect x="${card.x}" y="${card.y}" width="${card.size}" height="${card.size}" rx="${card.radius}" fill="#ffffff" filter="url(#shadow)" />
    </svg>
  `);

  return sharp({
    create: {
      width: canvasSize,
      height: canvasSize,
      channels: 4,
      background: navy,
    },
  })
    .composite([
      { input: cardLayer, top: 0, left: 0 },
      { input: logo, top: logoTop, left: logoLeft },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
};

const writeTargets = async (master, targets) => {
  await Promise.all(
    targets.map(([fileName, size]) =>
      sharp(master)
        .resize(size, size, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
        .png({ compressionLevel: 9 })
        .toFile(path.join(publicDir, fileName)),
    ),
  );
};

const standardMaster = await createMaster(variants.standard);
const maskableMaster = await createMaster(variants.maskable);

await writeTargets(standardMaster, standardTargets);
await writeTargets(maskableMaster, maskableTargets);

console.log(`Generated ${standardTargets.length + maskableTargets.length} PWA and platform icons.`);
