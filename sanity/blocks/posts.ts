import groq from 'groq';
import {IMAGE} from '../image';
import {PORTABLE_TEXT} from '../portableText/portableText';

const EXCERPT = groq`"excerpt":  array::join(string::split((pt::text(text)), "")[0..120],"")`;
const ALL_POSTS = groq`"posts":*[ _type == ^.type[0] && ^.showAll && !(_id in path('drafts.**'))]{...,${EXCERPT}, blogCategories[]->{
    _id,
    title,
    slug
  } } | order(publishedAt asc)`;

export const POSTS = groq`
  ${ALL_POSTS}, 
  !@.showAll => {posts[] { _type == 'reference' => @-> {..., ${EXCERPT}, blogCategories[]->{
    _id,
    title,
    slug
  }}, _type == 'card' => {..., 
  ...reference-> {
    "documentType": _type,
    (_type == "collection") => {
      "slug": "/collections/" + store.slug.current,
    },
    (_type == "blog") => {
      "slug": "/blog/" + store.slug.current,
    },
    (_type == "home") => {
      "slug": "/",
    },
    (_type == "page") => {
      "slug": "/" + slug.current,
    },
    (_type == "product" && store.isEnabled && store.status == "active") => {
      "slug": "/products/" + store.slug.current,
    },
  },text[]{${PORTABLE_TEXT}}, image{${IMAGE}}} }}`;
