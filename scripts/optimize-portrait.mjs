// Build-time asset conversion; original photograph remains untouched.
// Run with SHARP_MODULE pointing to a locally installed Sharp package.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const sharp = require(process.env.SHARP_MODULE || 'sharp');
await mkdir('public/portrait', { recursive: true });
// The square profile image is used in the page's Person metadata.
await sharp('src/assets/usman.jpg')
  .rotate()
  .extract({ left: 590, top: 555, width: 760, height: 760 })
  .resize(384, 384)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/portrait/usman-384.jpg');
