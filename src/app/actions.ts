'use server';

import { generatePortfolioSection } from '@/ai/flows/generate-portfolio-section';
import type { GeneratePortfolioSectionInput } from '@/ai/flows/generate-portfolio-section';

export async function generateAboutMeAction(): Promise<string> {
  const input: GeneratePortfolioSectionInput = {
    fullName: 'Denning Gichaba Ndege',
    title: 'Software Engineer | Full-Stack Developer | Cybersecurity Enthusiast | System Admin',
    email: 'gichabadenning254@gmail.com',
    phoneNumber: '0759316941',
    location: 'Nairobi, Kenya',
    githubProfile: 'https://github.com/denning01',
    linkedInProfile: 'https://www.linkedin.com/in/denning-gichaba-1804b022b/',
    portfolioGoal: 'Showcase my technical projects, skills, and journey as a full-stack developer aspiring to grow into cybersecurity and global consultancy.',
    professionalSummary: 'Motivated Software Engineer with a strong foundation in backend and full-stack development, passionate about building scalable applications and secure systems. Skilled in Python (Flask, Django), JavaScript (React), SQL, and API development. Experienced in collaborating on academic, personal, and internship projects. Currently pursuing opportunities to grow as a developer while exploring advanced cybersecurity solutions.'
  };

  try {
    const result = await generatePortfolioSection(input);
    return result.aboutMeSection;
  } catch (error) {
    console.error('AI generation failed:', error);
    return 'Failed to generate "About Me" section. Please try again later.';
  }
}
