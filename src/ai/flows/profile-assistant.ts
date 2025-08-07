'use server';

/**
 * @fileOverview An AI agent to assist service providers in summarizing their work experience and generating an effective tagline.
 *
 * - generateProfileSummary - A function that handles the profile summary and tagline generation.
 * - ProfileAssistantInput - The input type for the generateProfileSummary function.
 * - ProfileAssistantOutput - The return type for the generateProfileSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProfileAssistantInputSchema = z.object({
  workExperience: z
    .string()
    .describe('Description of the service provider\'s work experience.'),
  desiredTagline: z
    .string()
    .describe('Service provider\'s desired tagline for their profile.'),
});
export type ProfileAssistantInput = z.infer<typeof ProfileAssistantInputSchema>;

const ProfileAssistantOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the work experience.'),
  tagline: z.string().describe('An effective tagline for the service provider.'),
  shouldImproveTagline: z
    .boolean()
    .describe(
      'Whether or not the tagline should be improved to attract more business.'
    ),
  shouldImproveSummary: z
    .boolean()
    .describe(
      'Whether or not the work experience summary should be improved to attract more business.'
    ),
});
export type ProfileAssistantOutput = z.infer<typeof ProfileAssistantOutputSchema>;

export async function generateProfileSummary(
  input: ProfileAssistantInput
): Promise<ProfileAssistantOutput> {
  return profileAssistantFlow(input);
}

const profileAssistantPrompt = ai.definePrompt({
  name: 'profileAssistantPrompt',
  input: {schema: ProfileAssistantInputSchema},
  output: {schema: ProfileAssistantOutputSchema},
  prompt: `You are an AI assistant helping service providers create compelling profiles.

You will receive a description of their work experience and their desired tagline. You will use this information to create a concise summary of their work experience and an effective tagline.

Determine whether the current tagline and summary needs to be improved to attract more business, and if so, set the shouldImproveTagline/shouldImproveSummary output field appropriately, and provide a new summary/tagline. If the current summary/tagline is sufficient, then just return it without changes and set the flag to false.

Work Experience: {{{workExperience}}}
Desired Tagline: {{{desiredTagline}}}`,
});

const profileAssistantFlow = ai.defineFlow(
  {
    name: 'profileAssistantFlow',
    inputSchema: ProfileAssistantInputSchema,
    outputSchema: ProfileAssistantOutputSchema,
  },
  async input => {
    const {output} = await profileAssistantPrompt(input);
    return output!;
  }
);
