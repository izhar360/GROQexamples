import groq from 'groq';
import {COLOR_THEME} from '../colorTheme';
import {SEO} from '../seo';
import {BLOCKS} from './page';

export const HOME_PAGE = groq`
 blocks[]{
    ${BLOCKS}
  },
  colorTheme->{
    ${COLOR_THEME}
  },
  ${SEO}
`;
