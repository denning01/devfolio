"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Github, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { generateAboutMeAction } from '@/app/actions';

export function Hero() {
  const [aboutMe, setAboutMe] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function generateAboutMe() {
      try {
        const text = await generateAboutMeAction();
        setAboutMe(text);
      } catch (error) {
        console.error(error);
        setAboutMe('Error generating about me section.');
      } finally {
        setIsLoading(false);
      }
    }
    generateAboutMe();
  }, []);
  
  const personalInfo = {
    name: 'Denning Gichaba Ndege',
    title: 'Software Engineer | Full-Stack Developer | Cybersecurity Enthusiast',
    location: 'Nairobi, Kenya',
    email: 'gichabadenning254@gmail.com',
    phone: '+254759316941',
    github: 'https://github.com/denning01',
    linkedin: 'https://www.linkedin.com/in/denning-gichaba-1804b022b/',
  };

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1 flex flex-col items-center text-center">
            <div className="relative w-48 h-48 md:w-60 md:h-60 mb-6">
              <Image
                src="https://images.unsplash.com/photo-1529429612779-c8e40ef2f36d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29kZSUyMG9uJTIwc2NyZWVufGVufDB8fDB8fHww"
                alt={personalInfo.name}
                width={300}
                height={300}
                className="rounded-full object-cover border-4 border-primary/50 shadow-lg"
                data-ai-hint="laptop code"
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">{personalInfo.name}</h1>
            <p className="text-primary mt-2 font-semibold">{personalInfo.title}</p>
            <div className="flex mt-4 space-x-4">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                <Github size={24} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
            <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="/denning_gichaba_ndege_resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
          <div className="md:col-span-2">
            <h2 className="text-3xl font-headline font-bold mb-6 text-primary">About Me</h2>
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[75%]" />
              </div>
            ) : (
              <p className="text-lg text-foreground/80 leading-relaxed">
                {aboutMe}
              </p>
            )}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary"/>
                    <a href={`mailto:${personalInfo.email}`} className="text-foreground hover:text-primary transition-colors">{personalInfo.email}</a>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary"/>
                    <span className="text-foreground">{personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary"/>
                    <span className="text-foreground">{personalInfo.location}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
