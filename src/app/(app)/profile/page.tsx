import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { currentUser, mockProjects } from '@/lib/mock-data';
import { Mail, Github, Linkedin, Star, Edit } from 'lucide-react';
import Image from 'next/image';

export default function ProfilePage() {
  const userProjects = mockProjects.filter(p => p.members.some(m => m.id === currentUser.id));

  return (
    <div className="container mx-auto p-0 sm:p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader className="relative">
              <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8">
                <Edit className="h-4 w-4" />
              </Button>
              <div className="flex flex-col items-center pt-4">
                <Avatar className="h-24 w-24 mb-4 border-4 border-background shadow-md">
                  <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                  <AvatarFallback className="text-3xl">
                    {currentUser.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <h1 className="text-2xl font-bold">{currentUser.name}</h1>
                <p className="text-muted-foreground">{currentUser.bio}</p>
              </div>
            </CardHeader>
            <CardContent className="flex justify-center space-x-4">
              <Button variant="outline" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {currentUser.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                  {currentUser.endorsements[skill] && (
                     <span className="ml-2 flex items-center gap-1 text-amber-500">
                        <Star className="h-3 w-3" />
                        {currentUser.endorsements[skill]}
                     </span>
                  )}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                I am a passionate and driven developer with a strong foundation in modern web technologies. My journey into tech began with a curiosity for how things work, which quickly evolved into a love for building elegant and efficient applications. I thrive in collaborative environments and am always eager to learn new skills and take on challenging projects. Currently, I'm diving deep into the world of Generative AI and exploring how it can be leveraged to create innovative solutions.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
              <CardDescription>
                A showcase of my collaborative and personal work.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userProjects.map((project) => (
                <div key={project.id} className="border rounded-lg overflow-hidden group">
                  {project.image && (
                    <div className="aspect-video relative overflow-hidden">
                       <Image
                        src={project.image.imageUrl}
                        alt={project.image.description}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={project.image.imageHint}
                      />
                    </div>
                  )}
                  <div className="p-4 bg-card">
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
