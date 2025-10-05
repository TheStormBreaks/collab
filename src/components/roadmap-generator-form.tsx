
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateRoadmapAction, type RoadmapState } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Wand2, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Roadmap
        </>
      )}
    </Button>
  );
}

export function RoadmapGeneratorForm() {
  const initialState: RoadmapState = { success: false };
  const [state, formAction] = useActionState(generateRoadmapAction, initialState);

  return (
    <Card>
      <CardHeader>
        <CardDescription>
          Tell us your goal and desired skills, and our AI will create a personalized step-by-step learning path for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="careerGoal">Your Career Goal</Label>
              <Input
                id="careerGoal"
                name="careerGoal"
                placeholder="e.g., Become a Mobile App Developer"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skills">Skills you want to learn</Label>
              <Input
                id="skills"
                name="skills"
                placeholder="e.g., Flutter, Firebase, UI/UX"
                required
              />
            </div>
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>

        <div className="mt-6">
          {!state.success && state.message && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          {state.success && state.roadmap && (
            <Card className="bg-muted/50">
                <CardHeader>
                    <CardTitle>Your Personalized Roadmap</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                      {state.roadmap}
                    </div>
                </CardContent>
            </Card>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
