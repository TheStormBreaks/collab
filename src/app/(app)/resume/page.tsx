import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, FilePlus2 } from 'lucide-react';
import { ResumeFeedbackForm } from '@/components/resume-feedback-form';
import { ResumeBuilderForm } from '@/components/resume-builder-form';

export default function ResumePage() {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Resume Hub</h1>
            <p className="text-muted-foreground">
            Optimize your resume with AI or build a new one from scratch.
            </p>
        </div>

      <Tabs defaultValue="feedback" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="feedback"><BrainCircuit className="w-4 h-4 mr-2" />AI Feedback</TabsTrigger>
          <TabsTrigger value="builder"><FilePlus2 className="w-4 h-4 mr-2" />Builder</TabsTrigger>
        </TabsList>
        <TabsContent value="feedback">
          <Card>
            <CardHeader>
              <CardTitle>AI Resume Feedback</CardTitle>
              <CardDescription>
                Paste your resume below to get instant, actionable feedback from our AI career coach.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResumeFeedbackForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="builder">
          <Card>
            <CardHeader>
              <CardTitle>Resume Builder</CardTitle>
              <CardDescription>
                Fill out the form to generate a professional resume using our pre-vetted templates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResumeBuilderForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
