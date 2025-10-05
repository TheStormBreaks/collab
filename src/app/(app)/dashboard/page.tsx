import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  activeRoadmap,
  userProjects,
  mockFeed,
  currentUser,
} from '@/lib/mock-data';
import Link from 'next/link';
import { ArrowRight, PlusCircle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Welcome back, {currentUser.name.split(' ')[0]}!</CardTitle>
            <CardDescription>
              Here's a snapshot of your career journey. Keep up the great work!
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Main Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockFeed.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={item.user.avatarUrl} alt={item.user.name} />
                    <AvatarFallback>{item.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p>
                      <span className="font-semibold">{item.user.name}</span>{' '}
                      {item.action}{' '}
                      <span className="font-semibold text-primary">{item.target}</span>.
                    </p>
                    <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {/* My Career Roadmap */}
        <Card>
          <CardHeader>
            <CardTitle>My Career Roadmap</CardTitle>
            <CardDescription>{activeRoadmap.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Progress value={activeRoadmap.progress} />
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Next up:</span>{' '}
                {activeRoadmap.currentStep}
              </p>
              <Link href="/roadmaps" className="w-full">
                <Button variant="outline" className="w-full">
                  View Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* My Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>My Projects</CardTitle>
             <Link href="/projects">
              <Button variant="ghost" size="sm">
                <PlusCircle className="h-4 w-4 mr-2" />
                New
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                    <div className="p-3 rounded-md hover:bg-muted transition-colors">
                        <p className="font-semibold">{project.title}</p>
                        <p className="text-sm text-muted-foreground">
                        Role: {project.role} | Status: {project.status}
                        </p>
                    </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
