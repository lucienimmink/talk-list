/*
 * Social preview image (og:image / twitter:card), rendered once at build time.
 * 1200×630 (the size Facebook, LinkedIn, Slack and X expect for large previews):
 * the round portrait with an accent ring on an Adwaita-blue gradient.
 * No text, so the result doesn't depend on fonts installed on the build machine.
 */
import type { APIRoute } from "astro";
import { resolve } from "node:path";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO = 400;
const RING = 12;

export const GET: APIRoute = async () => {
  const photo = await sharp(resolve("src/assets/lucien-immink.jpg"))
    .resize(PHOTO, PHOTO)
    .composite([
      {
        input: Buffer.from(
          `<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}"/></svg>`,
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  const background = Buffer.from(`
    <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#3584e4"/>
          <stop offset="1" stop-color="#1a5fb4"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <circle cx="${cx}" cy="${cy}" r="${PHOTO / 2 + RING * 2}" fill="none" stroke="#ffffff" stroke-width="${RING}"/>
    </svg>`);

  const image = await sharp(background)
    .composite([{ input: photo, left: cx - PHOTO / 2, top: cy - PHOTO / 2 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
};
