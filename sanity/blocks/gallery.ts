import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SANITY_IMAGE} from '../sanityImage';

export const GALLERY = groq`
 ...,
 text[]{${PORTABLE_TEXT}},
 images[]{
${SANITY_IMAGE}
 }
`;
