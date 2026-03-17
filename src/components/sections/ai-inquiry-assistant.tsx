'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { aiInquiryAssistant } from '@/ai/flows/ai-inquiry-assistant-flow';
import { Loader2, Sparkles } from 'lucide-react';

export function AiInquiryAssistant() {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAnswer('');
    setError('');

    try {
      const result = await aiInquiryAssistant({ query });
      setAnswer(result.answer);
    } catch (err) {
      console.error(err);
      setError('Sorry, I encountered an error. Please try again or contact us directly.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container max-w-4xl">
        <Card className="border-border/50 shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-black">AI-Powered Inquiry Assistant</CardTitle>
            <CardDescription className="text-lg text-text-muted mt-2">
              Have a question? Get an instant answer from our AI assistant regarding our services, accreditations, and processes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., What VIP security services do you offer?"
                className="text-base py-6"
                disabled={isLoading}
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Getting Answer...
                  </>
                ) : (
                  'Ask D\'Virthus AI'
                )}
              </Button>
            </form>
            {(answer || error) && (
              <div className="mt-6 p-6 bg-surface rounded-md border border-border/50">
                <h3 className="font-semibold text-lg mb-2 text-text-main">Assistant's Response:</h3>
                {error ? (
                    <p className="text-destructive">{error}</p>
                ) : (
                    <p className="text-text-muted whitespace-pre-wrap">{answer}</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
