import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Rocket, Users, FolderKanban, FileText, Briefcase } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Rocket className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">CareerLaunchpad</span>
          </div>
          <nav>
            <Link href="/dashboard">
              <Button>Launch App</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6">
              Your Career Starts Here
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              An integrated platform that takes you from skill acquisition to getting hired. Learn, build your portfolio, and connect with a community of peers and mentors.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Get Started for Free
                <Rocket className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        {heroImage && (
          <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/8] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            </div>
          </section>
        )}

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">An All-in-One Career Platform</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Everything you need to accelerate your career journey, in one place.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-card rounded-xl shadow-md">
              <Briefcase className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">Personalized Career Roadmaps</h3>
              <p className="text-muted-foreground">AI-driven learning paths tailored to your goals with expert-vetted resources.</p>
            </div>
            <div className="p-8 bg-card rounded-xl shadow-md">
              <FolderKanban className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">Collabhive Projects</h3>
              <p className="text-muted-foreground">Gain practical experience by collaborating on real-world projects with peers.</p>
            </div>
            <div className="p-8 bg-card rounded-xl shadow-md">
              <FileText className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Resume Builder</h3>
              <p className="text-muted-foreground">Create and optimize your resume with actionable, AI-powered feedback.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CareerLaunchpad. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
