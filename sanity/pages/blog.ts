import groq from 'groq';
import {SEO} from '../seo';
import {PAGE_HEADER} from '../blocks/pageHeader';
import {PORTABLE_TEXT} from '../portableText/portableText';

export const BLOG = groq`
  pageHeader{
    ${PAGE_HEADER}
  },
  body[]{
    ${PORTABLE_TEXT}
  },
  ${SEO},
  title,
`;
