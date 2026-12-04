import { graphql } from "@/gql";

export const checkoutDocument = graphql(`
    query Checkout($id: ID!, $languageCode: LanguageCodeEnum!) {
        checkout(id: $id) {
            id
            lines {
                id
                quantity
                variant {
                    name
                    product {
                        name
                        translation(languageCode: $languageCode) {
                            name
                        }
                    }
                }
                totalPrice {
                    gross {
                        amount
                        currency
                    }
                }
            }
            totalPrice {
                gross {
                    amount
                    currency
                }
            }
        }
    }   
`);

export const checkoutCreateDocument = graphql(`
    mutation CheckoutCreate($channel: String!, $variantId: ID!, $quantity: Int!) {
        checkoutCreate(
            input: {
                channel: $channel
                lines: [{ variantId: $variantId, quantity: $quantity }]
            }
        ) {
            checkout {
                id
            }
            errors {
                field
                message
            }
        }
    }
`);

export const checkoutLinesAddDocument = graphql(`
    mutation CheckoutLinesAdd($id: ID!, $variantId: ID!, $quantity: Int!) {
        checkoutLinesAdd(id: $id, lines: [{variantId: $variantId, quantity: $quantity}]) {
            errors {
                field
                message
            }
        }
    }
`)

export const checkoutLineDeleteDocument = graphql(`
    mutation CheckoutLineDelete($id: ID!, $lineId: ID!) {
        checkoutLinesDelete(id: $id, linesIds: [$lineId]) {
            errors {
                field
                message
            }
        }
    }
`)