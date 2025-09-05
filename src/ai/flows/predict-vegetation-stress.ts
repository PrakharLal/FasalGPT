'use server';
/**
 * @fileOverview Predicts potential vegetation stress or disease risk in specific fields using historical and current spectral and environmental data.
 *
 * - predictVegetationStress - A function that handles the vegetation stress prediction process.
 * - PredictVegetationStressInput - The input type for the predictVegetationStress function.
 * - PredictVegetationStressOutput - The return type for the predictVegetationStress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictVegetationStressInputSchema = z.object({
  spectralDataUri: z
    .string()
    .describe(
      "A multispectral or hyperspectral image of the field, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  environmentalData: z.string().describe('Environmental sensor data including soil moisture, air temperature, humidity, and leaf wetness.'),
  historicalData: z.string().describe('Historical spectral and environmental data for the field.'),
  fieldId: z.string().describe('The ID of the field to predict vegetation stress for.'),
});
export type PredictVegetationStressInput = z.infer<typeof PredictVegetationStressInputSchema>;

const PredictVegetationStressOutputSchema = z.object({
  fieldId: z.string().describe('The ID of the field.'),
  stressLevel: z.string().describe('The predicted level of vegetation stress (e.g., low, medium, high).'),
  diseaseRisk: z.string().describe('The predicted risk of disease (e.g., low, medium, high).'),
  recommendations: z.string().describe('Recommendations for preventative measures.'),
  evidence: z.string().describe('Summary of the data and reasoning used to make the prediction'),
});
export type PredictVegetationStressOutput = z.infer<typeof PredictVegetationStressOutputSchema>;

export async function predictVegetationStress(input: PredictVegetationStressInput): Promise<PredictVegetationStressOutput> {
  return predictVegetationStressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictVegetationStressPrompt',
  input: {schema: PredictVegetationStressInputSchema},
  output: {schema: PredictVegetationStressOutputSchema},
  prompt: `You are an expert agronomist specializing in predicting vegetation stress and disease risk.

  Analyze the provided data to predict potential vegetation stress and disease risk for the specified field.
  Provide a stressLevel, diseaseRisk, recommendations for preventative measures, and a summary of the evidence supporting your prediction.

  Field ID: {{{fieldId}}}
  Historical Data: {{{historicalData}}}
  Environmental Data: {{{environmentalData}}}
  Spectral Image: {{media url=spectralDataUri}}

  Respond in a format that can be parsed as a JSON object matching this schema:
  \`\`\`json
  {{{outputSchema}}}
  \`\`\`
  `,
});

const predictVegetationStressFlow = ai.defineFlow(
  {
    name: 'predictVegetationStressFlow',
    inputSchema: PredictVegetationStressInputSchema,
    outputSchema: PredictVegetationStressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
