'use server';

import { z } from 'zod';

const inquirySchema = z.object({
  fullName: z.string(),
  organization: z.string(),
  email: z.string().email(),
  phone: z.string(),
  inquiryType: z.string(),
  message: z.string(),
});

export async function submitInquiry(values: z.infer<typeof inquirySchema>) {
  // This is a server action.
  // In a real application, you would process the form data here.
  // For example, send an email, save to a database, or call an external API.
  
  const validatedData = inquirySchema.parse(values);

  console.log("Received secure inquiry:");
  console.log(validatedData);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For now, we'll just log it to the server console.
  // In a real implementation, you might have:
  // await sendEmail({ to: 'info@dvirthus.com', from: validatedData.email, ... });

  return { success: true, data: validatedData };
}
