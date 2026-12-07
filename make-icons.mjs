import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const svg = readFileSync('icon.svg');

await sharp(svg).resize(192, 192).png().toFile('icon-192.png');
await sharp(svg).resize(512, 512).png().toFile('icon-512.png');
await sharp(svg).resize(180, 180).png().toFile('apple-touch-icon.png');

const inner = await sharp(svg).resize(410, 410).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#0A0713' } })
  .composite([{ input: inner, gravity: 'center' }])
  .png()
  .toFile('icon-maskable-512.png');

console.log('icons written');
