'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating the 'About Me' section of a portfolio.
 *
 * It takes user details as input and generates a compelling introductory paragraph for their portfolio.
 * - generatePortfolioSection - A function that calls the portfolio section generation flow.
 * - GeneratePortfolioSectionInput - The input type for the generatePortfolioSection function.
 * - GeneratePortfolioSectionOutput - The return type for the generatePortfolioSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePortfolioSectionInputSchema = z.object({
  fullName: z.string().describe('The full name of the individual.'),
  title: z.string().describe('The job title or profession of the individual.'),
  email: z.string().email().describe('The email address of the individual.'),
  phoneNumber: z.string().describe('The phone number of the individual.'),
  location: z.string().describe('The location of the individual.'),
  githubProfile: z.string().url().describe('The URL of the individual\'s GitHub profile.'),
  linkedInProfile: z.string().url().describe('The URL of the individual\'s LinkedIn profile.'),
  portfolioGoal: z.string().describe('The primary goal of the portfolio.'),
  professionalSummary: z.string().describe('A summary of their professional background and aspirations.'),
});
export type GeneratePortfolioSectionInput = z.infer<typeof GeneratePortfolioSectionInputSchema>;

const GeneratePortfolioSectionOutputSchema = z.object({
  aboutMeSection: z.string().describe('A generated \'About Me\' section for the portfolio.'),
});
export type GeneratePortfolioSectionOutput = z.infer<typeof GeneratePortfolioSectionOutputSchema>;

export async function generatePortfolioSection(
  input: GeneratePortfolioSectionInput
): Promise<GeneratePortfolioSectionOutput> {
  return generatePortfolioSectionFlow(input);
}

const generatePortfolioSectionPrompt = ai.definePrompt({
  name: 'generatePortfolioSectionPrompt',
  input: {schema: GeneratePortfolioSectionInputSchema},
  output: {schema: GeneratePortfolioSectionOutputSchema},
  prompt: `Compose a compelling "About Me" section for a portfolio, highlighting the individual's skills, experience, and aspirations.

  Use the following information to create the section:

  Full Name: {{{fullName}}}
  Title: {{{title}}}
  Email: {{{email}}}
  Phone Number: {{{phoneNumber}}}
  Location: {{{location}}}
  GitHub Profile: {{{githubProfile}}}
  LinkedIn Profile: {{{linkedInProfile}}}
  Portfolio Goal: {{{portfolioGoal}}}
  Professional Summary: {{{professionalSummary}}}
  `,
});

const generatePortfolioSectionFlow = ai.defineFlow(
  {
    name: 'generatePortfolioSectionFlow',
    inputSchema: GeneratePortfolioSectionInputSchema,
    outputSchema: GeneratePortfolioSectionOutputSchema,
  },
  async input => {
    const {output} = await generatePortfolioSectionPrompt(input);
    return output!;
  }
);
