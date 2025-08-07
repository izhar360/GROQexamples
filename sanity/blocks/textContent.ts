import groq from 'groq';
import {PORTABLE_TEXT} from '../portableText/portableText';

export const TEXT_CONTENT = groq`
 ...,
 text[]{${PORTABLE_TEXT}},
`;
