import {gql} from '@shopify/hydrogen';

export const PRODUCT_FIELDS = gql`
  fragment ProductFields on Product {
    handle
    id
    descriptionHtml
    options {
      name
      values
    }
    collections(first: 10) {
      nodes {
        id
        handle
      }
    }
    title
    vendor
    tags
  }
`;
