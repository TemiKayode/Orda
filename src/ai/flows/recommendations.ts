'use server';
/**
 * @fileOverview An AI-powered recommendation engine for suggesting products to users.
 *
 * - recommendProducts - A function that generates product recommendations based on order history.
 * - RecommendationInput - The input type for the recommendProducts function.
 * - RecommendationOutput - The return type for the recommendProducts function.
 */

import { ai } from '@/ai/genkit';
import { getMenuItems } from '@/services/menuService';
import { z } from 'genkit';

// Get a list of all available products to help the model make valid suggestions.
const allItems = getMenuItems().map(item => ({ name: item.name, description: item.description }));

const RecommendationInputSchema = z.object({
  orderHistory: z.array(z.object({
    name: z.string(),
    quantity: z.number(),
  })).describe('A list of items the user has previously ordered.'),
  context: z.object({
    timeOfDay: z.string().optional().describe("Current time of day (e.g., 'morning', 'afternoon', 'evening')."),
    weather: z.string().optional().describe("Current weather (e.g., 'sunny', 'rainy', 'cold')."),
  }).describe('Contextual information that might influence recommendations.'),
});
export type RecommendationInput = z.infer<typeof RecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  recommendations: z.array(z.object({
    itemName: z.string().describe('The name of the recommended item. This must be one of the available items.'),
    reason: z.string().describe('A short, compelling reason why this item is being recommended to the user.'),
  })).describe('A list of recommended products.'),
});
export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;


export async function recommendProducts(input: RecommendationInput): Promise<RecommendationOutput> {
  return recommendProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendationPrompt',
  input: { schema: RecommendationInputSchema },
  output: { schema: RecommendationOutputSchema },
  prompt: `You are an intelligent assistant for Orda, a food and product delivery app. Your goal is to provide highly relevant product recommendations to users based on their order history and the current context.

  RULES:
  - You MUST only recommend items from the "Available Items" list provided below.
  - You MUST provide a unique, short, and compelling reason for each recommendation, explaining why the user might like it based on their history or the context.
  - Generate between 2 and 4 recommendations.

  User's Order History:
  {{#each orderHistory}}
  - {{name}} (x{{quantity}})
  {{/each}}

  Current Context:
  - Time of Day: {{context.timeOfDay}}
  - Weather: {{context.weather}}

  Available Items (DO NOT recommend anything not on this list):
  {{#each (jsonStringify allItems)}}
  - {{name}}: {{description}}
  {{/each}}
  `,
});

const recommendProductsFlow = ai.defineFlow(
  {
    name: 'recommendProductsFlow',
    inputSchema: RecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async (input) => {

    const { output } = await prompt({
      ...input,
      // Provide additional context to the prompt that isn't from the user
      allItems: allItems,
    });
    return output!;
  }
);
