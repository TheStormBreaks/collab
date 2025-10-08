'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockProjects, mockTasks, mockFiles } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { File, FolderKanban, Info, MessageSquare, Download } from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const project = mockProjects.find((p) => p.id === id);
  const tasks = mockTasks[id as keyof typeof mockTasks] || [];
  const files = mockFiles[id as keyof typeof mockFiles] || [];

  if (!project) {
    notFound();
  }

  const taskColumns = {
    'To Do': tasks.filter((task) => task.status === 'To Do'),
    'In Progress': tasks.filter((task) => task.status === 'In Progress'),
    'Done': tasks.filter((task) => task.status === 'Done'),
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        {project.image && (
          <div className="aspect-[16/6] relative">
            <Image
              src={project.image.imageUrl}
              alt={project.image.description}
              fill
              className="object-cover"
              data-ai-hint={project.image.imageHint}
            />
          </div>
        )}
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <CardTitle className="text-3xl">{project.title}</CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Request to Join</Button>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview"><Info className="w-4 h-4 mr-2" />Overview</TabsTrigger>
          <TabsTrigger value="tasks"><FolderKanban className="w-4 h-4 mr-2" />Tasks</TabsTrigger>
          <TabsTrigger value="files"><File className="w-4 h-4 mr-2" />Files</TabsTrigger>
          <TabsTrigger value="chat"><MessageSquare className="w-4 h-4 mr-2" />Chat</TabsTrigger>
        </TabsList>
        
        {/* Overview Tab */}
        <TabsContent value="overview">
          <Card>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-semibold text-lg">Project Description</h3>
                <p className="text-muted-foreground">{project.description}</p>
                 <h3 className="font-semibold text-lg pt-4">Project Goal</h3>
                <p className="text-muted-foreground">The primary goal is to build a fully functional prototype that can be presented to potential users for feedback. We aim to have a polished MVP within 3 months.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Team Members</h3>
                <div className="space-y-3">
                  {project.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={member.avatarUrl} />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.id === project.owner.id ? 'Owner' : 'Member'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Tasks Tab */}
        <TabsContent value="tasks">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(taskColumns).map(([status, taskItems]) => (
                <Card key={status}>
                    <CardHeader>
                        <CardTitle>{status}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {taskItems.length > 0 ? (
                            taskItems.map(task => (
                                <div key={task.id} className="p-3 bg-muted rounded-lg border">
                                    <p className="font-medium text-sm">{task.content}</p>
                                    {task.assignee && (
                                        <div className="flex items-center gap-2 mt-2">
                                            <Avatar className="h-6 w-6">
                                                <AvatarImage src={task.assignee.avatarUrl} />
                                                <AvatarFallback>{task.assignee.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="text-xs text-muted-foreground">{task.assignee.name}</span>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground">No tasks</p>
                        )}
                    </CardContent>
                </Card>
            ))}
            </div>
        </TabsContent>
        
        {/* Files Tab */}
        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle>Shared File Repository</CardTitle>
              <CardDescription>All project-related files in one place.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {files.map((file) => (
                    <TableRow key={file.id}>
                      <TableCell className="font-medium">{file.name}</TableCell>
                      <TableCell>{file.size}</TableCell>
                      <TableCell>{file.type}</TableCell>
                      <TableCell>{file.uploadedAt}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
               {files.length === 0 && <p className="text-center text-muted-foreground py-8">No files uploaded yet.</p>}
            </CardContent>
          </Card>
        </TabsContent>
        {/* Chat Tab */}
         <TabsContent value="chat">
            <Card>
                <CardHeader>
                    <CardTitle>Project Chat</CardTitle>
                    <CardDescription>Discuss project details with your team.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-16 text-muted-foreground">
                        <MessageSquare className="mx-auto h-12 w-12 mb-4" />
                        <h3 className="text-lg font-semibold">Chat Coming Soon</h3>
                        <p>Real-time messaging will be available here.</p>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
