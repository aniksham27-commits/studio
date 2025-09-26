'use server';

/**
 * @fileOverview Generates personalized workout plans based on user's fitness level, goals, and available equipment.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - GeneratePersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - GeneratePersonalizedWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutPlanInputSchema = z.object({
  fitnessLevel: z
    .enum(['Beginner', 'Intermediate', 'Advanced'])
    .describe('Your current fitness level.'),
  goals: z
    .string()
    .describe(
      'Your fitness goals (e.g., weight loss, muscle gain, general fitness).' 
    ),
  availableEquipment: z
    .string()
    .describe(
      'The equipment you have available (e.g., dumbbells, resistance bands, gym access).' 
    ),
  workoutDuration: z
    .number()
    .describe('How long each workout should be, in minutes.')
    .default(30),
  workoutFrequency: z
    .number()
    .describe('How many days per week you want to workout.')
    .default(3),
});
export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('The personalized workout plan.'),
});
export type GeneratePersonalizedWorkoutPlanOutput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: GeneratePersonalizedWorkoutPlanInput
): Promise<GeneratePersonalizedWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPlanPrompt',
  input: {schema: GeneratePersonalizedWorkoutPlanInputSchema},
  output: {schema: GeneratePersonalizedWorkoutPlanOutputSchema},
  prompt: `You are a personal trainer who generates personalized workout plans based on the user's fitness level, goals, and available equipment.

  Fitness Level: {{{fitnessLevel}}}
  Goals: {{{goals}}}
  Available Equipment: {{{availableEquipment}}}
  Workout Duration: {{{workoutDuration}}} minutes
  Workout Frequency: {{{workoutFrequency}}} days per week

  Generate a detailed and personalized workout plan that takes into account all the information above. Make sure to include warm up and cool down exercises, and sets and repetitions for each exercise. The workout plan should be well-structured and easy to follow.
  Workout plan:`, 
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: GeneratePersonalizedWorkoutPlanInputSchema,
    outputSchema: GeneratePersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
