import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {LINK_EXTERNAL} from '../linkExternal';
import {LINK_INTERNAL} from '../linkInternal';

export const CONTENT_BANNER = groq`
 ...,
 content[]{
        (_type == 'card') => {
         text[]{${PORTABLE_TEXT}},
         image{
            ...,
         "id": asset._ref,
         "preview": asset->metadata.lqip,
          hotspot { x, y },
          crop {
             bottom,
             left,
             right,
             top,
            }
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
        },
      }
`;
