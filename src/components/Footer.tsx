import { Github, Linkedin, Code } from 'lucide-react';

export function Footer() {
    const year = new Date().getFullYear();
    const socialLinks = {
        github: 'https://github.com/denning01',
        linkedin: 'https://www.linkedin.com/in/denning-gichaba-1804b022b/',
    };

    return (
        <footer className="bg-muted/50 border-t">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary"/>
                        <p className="text-sm text-foreground/80">
                            &copy; {year} Denning Gichaba Ndege. All rights reserved.
                        </p>
                    </div>
                    <div className="flex space-x-4">
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
                            <Github size={22} />
                            <span className="sr-only">GitHub</span>
                        </a>
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
                            <Linkedin size={22} />
                            <span className="sr-only">LinkedIn</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
