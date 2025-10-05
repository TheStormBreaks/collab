import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockProjects } from '@/lib/mock-data';
import { Search, PlusCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-3xl">Collabhive Projects</CardTitle>
              <CardDescription>
                Find your next project and start building your portfolio.
              </CardDescription>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Project
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search projects by keyword or skill..." className="pl-10" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} className="flex flex-col overflow-hidden group">
            {project.image && (
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={project.image.imageUrl}
                  alt={project.image.description}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={project.image.imageHint}
                />
                 <div className="absolute top-2 right-2">
                    <Badge variant={project.status === 'Recruiting' ? 'default' : 'secondary'} className={project.status === 'Recruiting' ? 'bg-accent text-accent-foreground' : ''}>
                        {project.status}
                    </Badge>
                 </div>
              </div>
            )}
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={project.owner.avatarUrl} />
                    <AvatarFallback>{project.owner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{project.owner.name}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </badge>
                ))}
              </div>
            </CardContent>
            <div className="p-6 pt-0 mt-auto">
              <Link href={`/projects/${project.id}`}>
                <Button variant="outline" className="w-full">
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
