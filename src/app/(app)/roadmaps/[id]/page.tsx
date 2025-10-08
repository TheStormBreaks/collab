'use client';

import { useParams, notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockMasterRoadmaps } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import { Check, Dot } from 'lucide-react';

const mockRoadmapDetails = {
    "rdm-1": {
        stages: [
            {
                title: "Foundations of Web Development",
                duration: "4 Weeks",
                topics: ["HTML5 & CSS3 Essentials", "JavaScript Fundamentals", "DOM Manipulation", "Responsive Design & Flexbox"]
            },
            {
                title: "Frontend Frameworks",
                duration: "6 Weeks",
                topics: ["Introduction to React", "Components, Props, and State", "React Hooks & Lifecycle", "Building a Simple Web App with React"]
            },
            {
                title: "Backend Development",
                duration: "6 Weeks",
                topics: ["Introduction to Node.js & Express", "Creating RESTful APIs", "Working with Databases (MongoDB)", "Authentication & Authorization"]
            },
            {
                title: "Full-Stack Application",
                duration: "8 Weeks",
                topics: ["Project Planning & Architecture", "Connecting Frontend to Backend", "Deployment and Hosting", "Final Project: Build a MERN stack application"]
            }
        ]
    },
    "rdm-2": {
        stages: [
            { title: "Design Principles", duration: "3 Weeks", topics: ["Color Theory", "Typography", "Layout and Composition"] },
            { title: "User Research", duration: "4 Weeks", topics: ["User Personas", "Journey Mapping", "Usability Testing"] },
            { title: "Wireframing & Prototyping", duration: "5 Weeks", topics: ["Low-fidelity & High-fidelity", "Interactive Prototyping in Figma", "Design Handoff"] },
            { title: "Portfolio Project", duration: "4 Weeks", topics: ["Case Study Development", "Portfolio Website Design", "Presenting Your Work"] }
        ]
    },
     "rdm-3": {
        stages: [
            { title: "Python for Data Science", duration: "4 Weeks", topics: ["Pandas", "NumPy", "Matplotlib"] },
            { title: "Statistics & Probability", duration: "4 Weeks", topics: ["Descriptive & Inferential Statistics", "Hypothesis Testing", "Probability Distributions"] },
            { title: "Machine Learning Fundamentals", duration: "8 Weeks", topics: ["Supervised vs Unsupervised Learning", "Regression & Classification", "Model Evaluation"] },
            { title: "Capstone Project", duration: "6 Weeks", topics: ["Real-world Dataset Analysis", "Building a Predictive Model", "Communicating Results"] }
        ]
    },
     "rdm-4": {
        stages: [
            { title: "Python & Deep Learning Basics", duration: "4 Weeks", topics: ["PyTorch/TensorFlow", "Neural Networks", "Gradient Descent"] },
            { title: "Introduction to LLMs", duration: "6 Weeks", topics: ["Transformer Architecture", "Attention Mechanisms", "Popular LLM models"] },
            { title: "Prompt Engineering & Fine-Tuning", duration: "5 Weeks", topics: ["Crafting effective prompts", "Few-shot learning", "Fine-tuning an LLM on a custom dataset"] },
            { title: "Building with GenAI APIs", duration: "5 Weeks", topics: ["LangChain/LlamaIndex", "Vector Databases", "Creating a simple GenAI-powered app"] }
        ]
    }
}

export default function RoadmapDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const roadmap = mockMasterRoadmaps.find((r) => r.id === id);
  const details = mockRoadmapDetails[id as keyof typeof mockRoadmapDetails];

  if (!roadmap) {
    notFound();
  }

  const Icon = LucideIcons[roadmap.icon as keyof typeof LucideIcons] || LucideIcons.Briefcase;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-4 mb-2">
                <Icon className="h-10 w-10 text-primary" />
                <CardTitle className="text-3xl">{roadmap.title}</CardTitle>
            </div>
            <CardDescription>{roadmap.description}</CardDescription>
             <div className="flex flex-wrap gap-2 mt-4">
                {roadmap.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
            </div>
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto">Start This Roadmap</Button>
        </CardHeader>
      </Card>

        {details && (
             <div className="space-y-6">
                {details.stages.map((stage, index) => (
                    <Card key={index} className="overflow-hidden">
                        <CardHeader className="bg-muted/50 flex flex-row items-center justify-between py-4 px-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">{index + 1}</div>
                                <div>
                                    <h3 className="text-lg font-semibold">{stage.title}</h3>
                                    <p className="text-sm text-muted-foreground">Estimated Duration: {stage.duration}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <ul className="space-y-3">
                                {stage.topics.map((topic, topicIndex) => (
                                    <li key={topicIndex} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-green-500 mt-0.5" />
                                        <span>{topic}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>
        )}

        {!details && (
            <Card>
                <CardContent className="p-12 text-center text-muted-foreground">
                    <p>More details for this roadmap are coming soon!</p>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
