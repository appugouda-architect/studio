'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered product recommendations
 * based on user history and current trends.
 *
 * - `getProductRecommendations` -  A function that takes user history and returns a list of recommended products.
 * - `ProductRecommendationsInput` - The input type for the getProductRecommendations function.
 * - `ProductRecommendationsOutput` - The output type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const ProductRecommendationsInputSchema = z.object({
  userHistory: z.string().describe('The user browsing history and purchase patterns.'),
  productCatalog: z.string().describe('The entire product catalog available on the site.'),
});
export type ProductRecommendationsInput = z.infer<
  typeof ProductRecommendationsInputSchema
>;

// Define the output schema
const ProductRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .string()
    .describe('A list of product IDs recommended for the user.'),
});
export type ProductRecommendationsOutput = z.infer<
  typeof ProductRecommendationsOutputSchema
>;

// Exported function to call the flow
export async function getProductRecommendations(
  input: ProductRecommendationsInput
): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const productRecommendationsPrompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides product recommendations based on user history and the available product catalog.

  User History: {{{userHistory}}}
  Product Catalog: {{{productCatalog}}}

  Based on this information, recommend a list of product IDs that the user might be interested in.
  Return the product IDs as a comma separated string.
  `, // Use Handlebars templating
});

// Define the Genkit flow
const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationsPrompt(input);
    return output!;
  }
);
