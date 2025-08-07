// A job post creation AI agent.
//
// - jobPostAssistant - A function that handles the job post creation process.
// - JobPostAssistantInput - The input type for the jobPostAssistant function.
// - JobPostAssistantOutput - The return type for the jobPostAssistant function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobPostAssistantInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords describing the job, comma separated.'),
  desiredOutcomes: z
    .string()
    .describe('Desired outcomes or goals for the job, comma separated.'),
  companyDescription: z
    .string()
    .describe('A short description of the company.'),
});
export type JobPostAssistantInput = z.infer<typeof JobPostAssistantInputSchema>;

const JobPostAssistantOutputSchema = z.object({
  jobTitle: z.string().describe('A creative and effective job title.'),
  jobDescription: z.string().describe('A detailed job description.'),
});
export type JobPostAssistantOutput = z.infer<typeof JobPostAssistantOutputSchema>;

export async function jobPostAssistant(input: JobPostAssistantInput): Promise<JobPostAssistantOutput> {
  return jobPostAssistantFlow(input);
}

const jobPostAssistantPrompt = ai.definePrompt({
  name: 'jobPostAssistantPrompt',
  input: {schema: JobPostAssistantInputSchema},
  output: {schema: JobPostAssistantOutputSchema},
  prompt: `You are an expert job post creator. You will generate a job title and description based on the keywords and desired outcomes given.

  Company Description: {{{companyDescription}}}
  Keywords: {{{keywords}}}
  Desired Outcomes: {{{desiredOutcomes}}}

  Be creative and engaging.
  `,
});

const jobPostAssistantFlow = ai.defineFlow(
  {
    name: 'jobPostAssistantFlow',
    inputSchema: JobPostAssistantInputSchema,
    outputSchema: JobPostAssistantOutputSchema,
  },
  async input => {
    const {output} = await jobPostAssistantPrompt(input);
    return output!;
  }
);
