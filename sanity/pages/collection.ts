import groq from 'groq';
import {COLLECTION} from '../collection';
import {COLOR_THEME} from '../colorTheme';
import {HERO_COLLECTION} from '../heroes/collection';
import {LINK_INTERNAL} from '../linkInternal';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SEO_SHOPIFY} from '../seoShopify';
import {BLOCKS} from './page';

export const COLLECTION_PAGE = groq`
  _id,
  tags,
  text[]{${PORTABLE_TEXT}},
  colorTheme->{
    ${COLOR_THEME}
  },
  (showHero == true) => {
    hero {
      ${HERO_COLLECTION}
    },
  },
  blocks[]{
    ${BLOCKS}
  },
  ${SEO_SHOPIFY},
  "slug": store.slug.current,
  "sortOrder": store.sortOrder,
  "title": store.title,
  navigationList->{
  title,
  breadcrumbCollection->{
    "slug": store.slug.current
  },
    links[]{
      ${LINK_INTERNAL}
    }
  },
  collectionLinks[]->{
    _key,
    ${COLLECTION}
  },
  "collectionLinksSettings": *[_type == 'settings'][0].collectionLinks[]->{
    _key,
    ${COLLECTION}
    }
`;
