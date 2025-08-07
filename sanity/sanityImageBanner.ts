import groq from 'groq';

export const SANITY_IMAGE_BANNER = groq`
 
  ...,
"id": asset._ref,
"preview": asset->metadata.lqip,
hotspot { x, y },
crop {
  bottom,
  left,
  right,
  top,
}`;
