import groq from 'groq';
import {COLOR_THEME} from '../colorTheme';
import {CUSTOM_PRODUCT_OPTIONS} from '../customProductOptions';
import {MODULE_ACCORDION} from '../modules/accordion';
import {PORTABLE_TEXT} from '../portableText/portableText';
import {SEO_SHOPIFY} from '../seoShopify';

const BLOCKS = groq`...,
(_type == 'productTextObject') => {
  _type,
  productText[]{
    ${PORTABLE_TEXT}
  }
},
(_type == 'extras') => {
  _type,
  products[]->
},
(_type == 'accordion') => {
  ${MODULE_ACCORDION}
},
(_type == 'options') => {
  _type
},
(_type == 'storefrontDescription') => {
  _type
},
(_type == 'divider') => {
  _type
},
(_type == 'addToCart') => {
  _type
},
(_type == 'reference') => @->{
  ...,
  input[]{
    ...,
    (_type == 'imageSelect') => {
      ...,
      options[]{
        value,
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
        }
      }
     },
  }
}
`;

export const PRODUCT_PAGE = groq`
  _id,
  "available": !store.isDeleted && store.status == 'active',
  accordion {
    ${MODULE_ACCORDION},
  },
  body[]{
    ${PORTABLE_TEXT}
  },
  colorTheme->{
    ${COLOR_THEME}
  },
  "customProductOptions": *[_type == 'settings'][0].customProductOptions[title in ^.store.options[].name] {
    ${CUSTOM_PRODUCT_OPTIONS}
  },
  attributes,
  "hideGifts": *[_type == 'settings'][0].hideGifts[]->{
    _key,
    "gid": store.gid,
    "slug": "/collections/" + store.slug.current,
    "title": store.title,
  },
    productDescription[]{
    ${BLOCKS},
    (_type == "productContent") => @-> {
     productDescription[]{${BLOCKS}}
    }
  },
  "gid": store.gid,
  ${SEO_SHOPIFY},
  "slug": store.slug.current,
`;
