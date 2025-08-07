import groq from 'groq';
import {LINK_EXTERNAL} from '../linkExternal';
import {LINK_INTERNAL} from '../linkInternal';
import {PORTABLE_TEXT} from '../portableText/portableText';

import { SANITY_IMAGE_BANNER } from '../sanityImageBanner';

export const PAGE_BANNER_EXTENDED = groq`
 ...,
 items[]{
   
    
  (_type == 'textObject') => {
    ...,
    cta[]{
        (_type == 'linkExternal') => {
          ${LINK_EXTERNAL}
        },
        (_type == 'linkInternal') => {
          ${LINK_INTERNAL}
        },
      title,
    },

    text[]{${PORTABLE_TEXT}},
    

  },


  (_type == 'Image') => {
  ...,
   image{
    ${SANITY_IMAGE_BANNER}
   },

   imageMobile{
    ${SANITY_IMAGE_BANNER}
   },

   cta[]{
    (_type == 'linkExternal') => {
      ${LINK_EXTERNAL}
    },
    (_type == 'linkInternal') => {
      ${LINK_INTERNAL}
    },
  title,
},

   


  },
 },
 
`;
