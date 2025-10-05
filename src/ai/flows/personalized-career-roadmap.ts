'use server';

/**
 * @fileOverview Personalized career roadmap flow.
 *
 * - personalizedCareerRoadmap - A function that generates a personalized career roadmap.
 * - PersonalizedCareerRoadmapInput - The input type for the personalizedCareerRoadmap function.
 * - PersonalizedCareerRoadmapOutput - The return type for the personalizedCareerRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareerRoadmapInputSchema = z.object({
  careerGoal: z.string().describe('The desired career goal of the student.'),
  skills: z
    .array(z.string())
    .describe('A list of skills the student has or wants to learn.'),
});
export type PersonalizedCareerRoadmapInput = z.infer<
  typeof PersonalizedCareerRoadmapInputSchema
>;

const PersonalizedCareerRoadmapOutputSchema = z.object({
  roadmap: z
    .string()
    .describe('A personalized career roadmap with step-by-step instructions.'),
});
export type PersonalizedCareerRoadmapOutput = z.infer<
  typeof PersonalizedCareerRoadmapOutputSchema
>;

export async function personalizedCareerRoadmap(
  input: PersonalizedCareerRoadmapInput
): Promise<PersonalizedCareerRoadmapOutput> {
  return personalizedCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareerRoadmapPrompt',
  input: {schema: PersonalizedCareerRoadmapInputSchema},
  output: {schema: PersonalizedCareerRoadmapOutputSchema},
  prompt: `You are an expert career coach. Your goal is to create a personalized career roadmap for students based on their goals and skills.

  The career goal is: {{{careerGoal}}}.
  The skills the student has or wants to learn are: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.

  Create a detailed, step-by-step roadmap that includes specific learning resources, projects, and networking opportunities. Make the tone encouraging and supportive.
  Be concise. Be direct. Do not add additional fluff to the response.
  Focus on the skills the student wants to learn.  Also include some projects that can help the student learn those skills.
  Include links to some external resources.
  `,
});

const personalizedCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'personalizedCareerRoadmapFlow',
    inputSchema: PersonalizedCareerRoadmapInputSchema,
    outputSchema: PersonalizedCareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
