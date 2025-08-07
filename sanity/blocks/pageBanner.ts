import groq from 'groq';
import {LINK_EXTERNAL} from '../linkExternal';
import {LINK_INTERNAL} from '../linkInternal';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SANITY_IMAGE} from '../sanityImage';

export const PAGE_BANNER = groq`
 ...,
 text[]{${PORTABLE_TEXT}},
 items[]{
  (_type == 'textObject') => {
    ...,
    text[]{${PORTABLE_TEXT}},
  },
  (_type == 'image') => {
    ${SANITY_IMAGE}
  },
 },
 cta[]{
        (_type == 'linkExternal') => {
          ${LINK_EXTERNAL}
        },
        (_type == 'linkInternal') => {
          ${LINK_INTERNAL}
        },
      title,
    }
`;
