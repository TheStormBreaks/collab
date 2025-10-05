
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getResumeFeedbackAction, type ResumeState } from '@/lib/actions';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { BrainCircuit, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Get Feedback
        </>
      )}
    </Button>
  );
}

export function ResumeFeedbackForm() {
  const initialState: ResumeState = { success: false };
  const [state, formAction] = useActionState(getResumeFeedbackAction, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <Textarea
          name="resumeText"
          placeholder="Paste your full resume text here..."
          className="min-h-[300px] text-sm"
          required
        />
        <SubmitButton />
      </form>

      <div className="mt-6">
          {!state.success && state.message && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          {state.success && state.feedback && (
            <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle>AI Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                      {state.feedback}
                    </div>
                </CardContent>
            </Card>
          )}
        </div>
    </div>
  );
}
