import path from 'node:path';
import sharp from 'sharp';

const [inputArg, outputArg, maxWidthArg = '3200', qualityArg = '82'] = process.argv.slice(2);

if (!inputArg || !outputArg) {
  throw new Error('Usage: node scripts/optimize-image.mjs <input> <output.webp> [maxWidth] [quality]');
}

const input = path.resolve(inputArg);
const output = path.resolve(outputArg);
const maxWidth = Number.parseInt(maxWidthArg, 10);
const quality = Number.parseInt(qualityArg, 10);

if (!Number.isInteger(maxWidth) || maxWidth < 1) {
  throw new Error('maxWidth must be a positive integer.');
}

if (!Number.isInteger(quality) || quality < 1 || quality > 100) {
  throw new Error('quality must be an integer between 1 and 100.');
}

const result = await sharp(input)
  .rotate()
  .resize({ width: maxWidth, withoutEnlargement: true })
  .webp({ quality, effort: 6, smartSubsample: true })
  .toFile(output);

console.log(JSON.stringify({ output, width: result.width, height: result.height, bytes: result.size }));
