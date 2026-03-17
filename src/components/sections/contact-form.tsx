'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { submitInquiry } from '@/app/actions';

const formSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  organization: z.string().min(2, { message: 'Organization name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid contact number.' }),
  inquiryType: z.enum([
    'Premium Guard Deployment',
    'VIP & Executive Protection',
    'Corporate Investigation & Intelligence',
    'Comprehensive Security Audit',
  ]),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }).max(1000),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
        await submitInquiry(values);
        toast({
            title: "Request Transmitted",
            description: "Your secure request has been received. Our command staff will respond shortly.",
        });
        form.reset();
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Transmission Failed",
            description: "There was a problem submitting your request. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <section className="py-24 bg-surface" id="contact-form">
      <div className="container max-w-4xl">
        <Card className="border-border/50 shadow-lg">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-black">Request a Confidential Risk Assessment</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Full Name / Title</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Juan Dela Cruz, Director of Operations" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="organization"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Corporate Entity / Organization</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Ayala Land Inc." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Secure Email Address</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="e.g., j.delacruz@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Direct Contact Number</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., +63 917 123 4567" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="inquiryType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Nature of Inquiry</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a service category" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Premium Guard Deployment">Premium Guard Deployment</SelectItem>
                                    <SelectItem value="VIP & Executive Protection">VIP & Executive Protection</SelectItem>
                                    <SelectItem value="Corporate Investigation & Intelligence">Corporate Investigation & Intelligence</SelectItem>
                                    <SelectItem value="Comprehensive Security Audit">Comprehensive Security Audit</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Message / Brief Description</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="Provide a brief overview of your security requirements."
                                className="resize-none"
                                {...field}
                                rows={5}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-lg" disabled={isSubmitting}>
                         {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Transmitting...
                            </>
                        ) : (
                            'Transmit Secure Request'
                        )}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
