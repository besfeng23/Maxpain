'use server';

import { aiInquiryAssistant } from '@/ai/flows/ai-inquiry-assistant-flow';
import type { AiInquiryAssistantInput, AiInquiryAssistantOutput } from '@/ai/flows/ai-inquiry-assistant-flow';

export async function askAI(input: AiInquiryAssistantInput): Promise<AiInquiryAssistantOutput> {
  try {
    const response = await aiInquiryAssistant(input);
    return response;
  } catch (error) {
    console.error('Error calling AI assistant:', error);
    return { answer: 'I apologize, but I am currently unable to process your request. Please try again later or contact our team directly.' };
  }
}
