import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SANITY_IMAGE} from '../sanityImage';

export const TEXT_IMAGE = groq`
 ...,
 items[]{
  (_type == 'textObject') => {
    ...,
    text[]{${PORTABLE_TEXT}},
  },
  (_type == 'image') => {
    ${SANITY_IMAGE}
  },
 },
`;
