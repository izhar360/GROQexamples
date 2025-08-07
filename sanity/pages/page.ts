import groq from 'groq';
import {IMAGES_BANNER} from '../blocks/imagesBanner';
import {COLOR_THEME} from '../colorTheme';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SEO} from '../seo';
import {PAGE_BANNER} from '../blocks/pageBanner';
import { PAGE_BANNER_EXTENDED } from '../blocks/pageBannerExtended';

import {TEXT_CONTENT} from '../blocks/textContent';
import {POSTS} from '../blocks/posts';
import {REVIEWS} from '../blocks/reviews';
import {COLLECTIONS_BANNER} from '../blocks/collectionsBanner';
import {PAGE_HEADER} from '../blocks/pageHeader';
import {GALLERY} from '../blocks/gallery';
import {TEXT_IMAGE} from '../blocks/textImage';
import {CONTENT_BANNER} from '../blocks/contentBanner';
import { BLOG_GRID_QUERY } from '../blocks/blogPosts';



export const BLOCKS = groq`
...,
(_type == "posts")=>{
  ${POSTS}
},
(_type == "blogPosts") => {
  ${BLOG_GRID_QUERY}
},
(_type == "textContent")=>{
  ${TEXT_CONTENT}
},
(_type == "imagesBanner") => {
  ${IMAGES_BANNER}
},
(_type == "pageHeader") => {
  ${PAGE_HEADER}
},
(_type == "gallery")=>{
  ${GALLERY}
},
(_type == "textImage")=>{
  ${TEXT_IMAGE}
}, 
(_type == "collectionsBanner")=>{
    ..., ${COLLECTIONS_BANNER}
  },
(_type == "reviews")=>{
    ..., ${REVIEWS}
  },
(_type == "productCarousel")=>{
    ..., collection->,
      "slug": "/collections/" + collection->store.slug.current,
    },
(_type == "imagesBanner") => {
    ${IMAGES_BANNER}
  },
(_type == "contentBanner") => {
    ${CONTENT_BANNER}
  },
(_type == "pageBanner")=>{
    ${PAGE_BANNER}
  },
  (_type == "pageBannerExtended")=>{
    ${PAGE_BANNER_EXTENDED}
  }`;

export const PAGE = groq`
  blocks[]{
    ${BLOCKS}
  },
  body[]{
    ${PORTABLE_TEXT}
  },
  colorTheme->{
    ${COLOR_THEME}
  },
  ${SEO},
  slug,
  title,
`;
