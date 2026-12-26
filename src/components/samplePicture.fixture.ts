import { palettes } from '@/palettes.js';

const { 'paper-2': ground, rule, 'ink-3': ink } = palettes.light;

/** A striped stand-in for a photo, with its name in the middle. */
export const samplePicture = (name: string): Blob => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440">
    <defs>
      <pattern id="stripes" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="16" height="16" fill="${ground}"/>
        <path d="M0 0v16" stroke="${rule}" stroke-width="2"/>
      </pattern>
    </defs>
    <rect width="640" height="440" fill="url(#stripes)"/>
    <text x="320" y="228" text-anchor="middle" font-family="sans-serif" font-size="26" fill="${ink}">${name}</text>
  </svg>`;
  return new Blob([svg], { type: 'image/svg+xml' });
};
