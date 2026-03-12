'use server';
/**
 * @fileOverview An AI agent that generates descriptive alert messages for land encroachment.
 *
 * - generateAlertDescription - A function that handles the alert message generation process.
 * - AlertDescriptionGenerationInput - The input type for the generateAlertDescription function.
 * - AlertDescriptionGenerationOutput - The return type for the generateAlertDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AlertDescriptionGenerationInputSchema = z.object({
  surveyNumber: z.string().describe('The survey number of the encroached land.'),
  village: z.string().describe('The village where the encroachment was detected.'),
});
export type AlertDescriptionGenerationInput = z.infer<typeof AlertDescriptionGenerationInputSchema>;

const AlertDescriptionGenerationOutputSchema = z.object({
  alertMessage: z
    .string()
    .describe('A descriptive alert message for the detected land encroachment.'),
});
export type AlertDescriptionGenerationOutput = z.infer<typeof AlertDescriptionGenerationOutputSchema>;

export async function generateAlertDescription(
  input: AlertDescriptionGenerationInput
): Promise<AlertDescriptionGenerationOutput> {
  return alertDescriptionGenerationFlow(input);
}

const alertDescriptionGenerationPrompt = ai.definePrompt({
  name: 'alertDescriptionGenerationPrompt',
  input: {schema: AlertDescriptionGenerationInputSchema},
  output: {schema: AlertDescriptionGenerationOutputSchema},
  prompt: `You are an AI assistant tasked with generating clear and descriptive alert messages for detected land encroachments.

Generate an alert message that clearly states a warning for a possible encroachment, including the specific survey number and village.

Example:
"Warning: Possible Encroachment detected on Survey No 124, Village: Thirupattur."

Now, generate an alert message for the following details:
Survey Number: {{{surveyNumber}}}
Village: {{{village}}}`,
});

const alertDescriptionGenerationFlow = ai.defineFlow(
  {
    name: 'alertDescriptionGenerationFlow',
    inputSchema: AlertDescriptionGenerationInputSchema,
    outputSchema: AlertDescriptionGenerationOutputSchema,
  },
  async input => {
    const {output} = await alertDescriptionGenerationPrompt(input);
    return output!;
  }
);
