import { graphql } from "@/gql";

export const productListDocument = graphql(`
  query ProductList($channel: String!, $languageCode: LanguageCodeEnum!, $first: Int!) {
    products(first: $first, channel: $channel) {
      edges {
        node {
          id
          slug
          name
          translation(languageCode: $languageCode) {
            name
          }
          thumbnail(size: 512) {
            url
          }
          pricing {
            priceRange {
              start {
                gross {
                  amount
                  currency
                }
              }
            }
          }
        }
      }
    }
  }
`);

export const productDetailDocument = graphql(`
  query ProductDetail($slug: String!, $channel: String!, $languageCode: LanguageCodeEnum!) {
    product(slug: $slug, channel: $channel) {
      id
      name
      seoDescription
      translation(languageCode: $languageCode) {
        name
        seoDescription
      }
      thumbnail(size: 1024) {
        url
      }
      variants {
        id
        name
        pricing {
          price {
            gross {
              amount
              currency
            }
          }
        }
      }
    }
  }
`);