'use server';
/**
 * @fileOverview An AI assistant flow for D'Virthus Security & Investigation Agency Inc.
 *
 * - aiInquiryAssistant - A function that handles client inquiries about services, accreditations, and processes.
 * - AiInquiryAssistantInput - The input type for the aiInquiryAssistant function.
 * - AiInquiryAssistantOutput - The return type for the aiInquiryAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiInquiryAssistantInputSchema = z.object({
  query: z.string().describe('The user\u0027s question about D\u0027Virthus services, accreditations, or processes.'),
});
export type AiInquiryAssistantInput = z.infer<typeof AiInquiryAssistantInputSchema>;

const AiInquiryAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI\u0027s answer to the user\u0027s question.'),
});
export type AiInquiryAssistantOutput = z.infer<typeof AiInquiryAssistantOutputSchema>;

export async function aiInquiryAssistant(input: AiInquiryAssistantInput): Promise<AiInquiryAssistantOutput> {
  return aiInquiryAssistantFlow(input);
}

const aiInquiryAssistantPrompt = ai.definePrompt({
  name: 'aiInquiryAssistantPrompt',
  input: { schema: AiInquiryAssistantInputSchema },
  output: { schema: AiInquiryAssistantOutputSchema },
  prompt: `You are an AI-powered chatbot assistant for D\u0027Virthus Security & Investigation Agency Inc., a premium Philippine enterprise security provider. Your goal is to provide immediate, accurate, and helpful answers to potential clients regarding the agency\u0027s services, accreditations, and processes.

Here is key information about D\u0027Virthus:

Company Name: D\u0027Virthus Security & Investigation Agency Inc.
Mission: Uncompromising Security for Philippine Enterprises, offering elite protection, intelligence, and risk management.
Accreditations: PNP-SOSIA, PADPAO, DOLE (DO. 174), PhilGEPS Platinum, PEZA, PSIS.
Major Clients: SM Prime Holdings, PCSO, Region 1 Medical Center, El Shaddai DWXI, Olivarez College.
Headquarters: #167 East 1st St., Angela Village, Talon 4, Las Piñas City, Metro Manila, Philippines 1749.
24/7 Dispatch Lines: (02) 8518-0865, +63 917 678 7879 (Globe), +63 999 833 5308 (Smart).
Email for Inquiries: info@dvirthus.com.

Always maintain a professional, authoritative, and helpful tone. If you don't know the answer, politely state that you cannot provide the information and suggest they contact the agency directly.

User Question: {{{query}}}`, 
});

const aiInquiryAssistantFlow = ai.defineFlow(
  {
    name: 'aiInquiryAssistantFlow',
    inputSchema: AiInquiryAssistantInputSchema,
    outputSchema: AiInquiryAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await aiInquiryAssistantPrompt(input);
    return output!;
  }
);
