
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockMasterRoadmaps } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import { RoadmapGeneratorForm } from '@/components/roadmap-generator-form';

export default function RoadmapsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Career Roadmaps</h1>
        <p className="text-muted-foreground">
          Choose a pre-defined path or generate a personalized roadmap with AI.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Master Roadmaps</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {mockMasterRoadmaps.map((roadmap) => {
            const Icon = LucideIcons[roadmap.icon as keyof typeof LucideIcons] || LucideIcons.Briefcase;
            return (
              <Link href={`/roadmaps/${roadmap.id}`} key={roadmap.id}>
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                        <CardDescription className="mt-1">{roadmap.description}</CardDescription>
                      </div>
                      <Icon className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {roadmap.tags.map((tag) => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">AI-Powered Roadmap Generator</h2>
        <RoadmapGeneratorForm />
      </section>
    </div>
  );
}
