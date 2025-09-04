import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github } from 'lucide-react';

const projectsData = [
  {
    title: "Travel Experience Journal",
    description: "A full-stack web application for travelers to share posts, comment, follow others, and tag locations. Features authentication, CRUD, and image uploads.",
    tags: ["Flask", "React", "PostgreSQL", "REST API"],
    imageUrl: "https://picsum.photos/seed/travel-journal/600/400",
    imageHint: "travel journal",
    githubUrl: "https://github.com/denning01",
  },
  {
    title: "Rental Management System (CLI)",
    description: "A CLI tool built with Python and SQLAlchemy ORM for managing properties, tenants, and payments. Features property & tenant management, payment tracking, and reporting.",
    tags: ["Python", "SQLAlchemy", "CLI"],
    imageUrl: "https://picsum.photos/seed/cli-app/600/400",
    imageHint: "CLI application",
    githubUrl: "https://github.com/denning01",
  },
  {
    title: "Bot Battlr",
    description: "A mini React app where users enlist bots to their army and manage them. Features CRUD operations and API integration.",
    tags: ["React", "API Integration"],
    imageUrl: "https://picsum.photos/seed/robot-battle/600/400",
    imageHint: "robot battle",
    githubUrl: "https://github.com/denning01",
  },
  {
    title: "Movie Recommendation Engine",
    description: "A React-based app integrating TMDb API for personalized movie search and recommendations.",
    tags: ["React", "TMDb API"],
    imageUrl: "https://picsum.photos/seed/movie-app/600/400",
    imageHint: "movie screen",
    githubUrl: "https://github.com/denning01",
  },
  {
    title: "E-commerce App",
    description: "Full-stack project for second-hand clothes with React frontend and Django backend. Features multiple user roles and order management.",
    tags: ["React", "Django", "E-commerce"],
    imageUrl: "https://picsum.photos/seed/clothing-store/600/400",
    imageHint: "clothing store",
    githubUrl: "https://github.com/denning01",
  },
  {
    title: "Quiz Management App",
    description: "A full CRUD app built with React and JSON Server to create, edit, and delete quizzes.",
    tags: ["React", "JSON Server", "CRUD"],
    imageUrl: "https://picsum.photos/seed/quiz-app/600/400",
    imageHint: "quiz paper",
    githubUrl: "https://github.com/denning01",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Projects</h2>
          <p className="text-lg text-foreground/80 mt-2">A selection of my recent work.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <Card key={project.title} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="object-cover"
                    data-ai-hint={project.imageHint}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="font-headline mb-2">{project.title}</CardTitle>
                <CardDescription className="text-foreground/80">{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex flex-col items-start">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
