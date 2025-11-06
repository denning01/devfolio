"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Github, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function Hero() {
  const aboutMe = "Motivated Software Engineer with a strong foundation in backend and full-stack development, passionate about building scalable applications and secure systems. Skilled in Python (Flask, Django), JavaScript (React), SQL, and API development. Experienced in collaborating on academic, personal, and internship projects. Currently pursuing opportunities to grow as a developer while exploring advanced cybersecurity solutions.";
  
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
    <section id="about" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-12">
          
          {/* Name and Title Section */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground animate-text-glow mb-4">{personalInfo.name}</h1>
            <p className="text-primary mt-2 font-semibold text-base md:text-lg">{personalInfo.title}</p>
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

          {/* About Me Section */}
          <div className="w-full max-w-4xl text-center">
            <h2 className="text-3xl font-headline font-bold mb-6 text-primary">About Me</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {aboutMe}
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm max-w-lg mx-auto">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <Mail className="w-5 h-5 text-primary"/>
                    <a href={`mailto:${personalInfo.email}`} className="text-foreground hover:text-primary transition-colors">{personalInfo.email}</a>
                </div>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <Phone className="w-5 h-5 text-primary"/>
                    <span className="text-foreground">{personalInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3 col-span-1 sm:col-span-2 justify-center sm:justify-start">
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
