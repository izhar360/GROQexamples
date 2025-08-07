import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';

export const COLLECTIONS_BANNER = groq`
 ...,
 items[]{
        (_type == 'item') => {
         text[]{${PORTABLE_TEXT}},
         collection->{
            image,
            "imageUrl":store.imageUrl,
            "title":store.title,
            "slug": "/collections/" + store.slug.current,
         },
       
        },
    }
`;
