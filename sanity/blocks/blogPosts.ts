// blogGridQuery.ts
import groq from 'groq';
import {IMAGE} from '../image';
import {PORTABLE_TEXT} from '../portableText/portableText';

const EXCERPT = groq`"excerpt": array::join(string::split((pt::text(text)), "")[0..120],"")`;

export const BLOG_GRID_QUERY = groq`
  text,
  
  "posts": *[
    _type == "blog" 
    && !(_id in path('drafts.**'))
  ] | order(publishedAt desc) {
    _id,
    title,
    slug,
    
    
    publishedAt,
    image {${IMAGE}},
    ${EXCERPT},
    text[]{${PORTABLE_TEXT}},
    blogCategories[]->{
      _id,
      title,
      slug
    }
  },
  "categories": *[_type == "blogCategory"] | order(title asc) {
    _id,
    title,
    slug
  }
`;