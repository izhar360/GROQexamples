import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SANITY_IMAGE} from '../sanityImage';
import {LINK_EXTERNAL} from '../linkExternal';
import {LINK_INTERNAL} from '../linkInternal';

export const PAGE_HEADER = groq`
 ...,
 text[]{
   ...,
   ${PORTABLE_TEXT}
 },
 image{
  ${SANITY_IMAGE}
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
