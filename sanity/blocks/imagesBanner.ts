import groq from 'groq';
import {LINK_EXTERNAL} from '../linkExternal';
import {LINK_INTERNAL} from '../linkInternal';
import {PORTABLE_TEXT} from '../portableText/portableText';

export const IMAGES_BANNER = groq`
 ...,
 text[]{${PORTABLE_TEXT}},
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
