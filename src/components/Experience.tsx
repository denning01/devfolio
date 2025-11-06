import { Briefcase, Award } from "lucide-react";

const experienceData = [
    {
    role: "Software Engineer",
    company: "Hela Capital",
    duration: "Present",
    description: "Developing and debugging in-house systems for a dynamic fintech company. Working primarily with PHP and the Yii framework to build and maintain robust financial applications.",
  },
  {
    role: "Software Engineer Intern",
    company: "Adanian LABS",
    duration: "Mar 2025 - Jul 2025",
    description: "Contributed to requirement gathering, backend API design, troubleshooting, and documentation. Collaborated with senior engineers to configure systems and deploy applications.",
  },
  {
    role: "IT Support",
    company: "Parliament of Kenya",
    duration: "Sep 2022 - Dec 2022",
    description: "Provided technical support and troubleshooting for hardware and software issues within the parliamentary offices.",
  },
  {
    role: "Freelance & Academic Projects",
    company: "Personal Development",
    duration: "Ongoing",
    description: "Developed multiple full-stack web apps with Flask, Django, React, and PostgreSQL. Built REST APIs for authentication, CRUD operations, and integrations. Applied version control with GitHub for collaborative work.",
  },
];

const certificationsData = [
    { name: "Software Engineering Certificate", issuer: "Moringa School" },
    { name: "KCNA - Kubernetes Cloud Native Associate", issuer: "Cloud Native Computing Foundation" },
    { name: "Bachelor’s Degree in Computer Information Systems", issuer: "Kenya Methodist University" },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Journey & Credentials</h2>
          <p className="text-lg text-foreground/80 mt-2">My professional experience and qualifications.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-headline font-bold text-foreground mb-8 flex items-center gap-3">
              <Briefcase className="w-7 h-7 text-primary" />
              Work Experience
            </h3>
            <div className="relative pl-6 after:absolute after:inset-y-0 after:w-px after:bg-border after:left-0">
              {experienceData.map((item, index) => (
                <div key={index} className="relative mb-8 pl-8">
                  <div className="absolute -left-[7px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-muted/50"></div>
                  <p className="font-semibold text-foreground/80">{item.duration}</p>
                  <h4 className="text-lg font-headline font-bold mt-1">{item.role}</h4>
                  <p className="text-primary font-medium">{item.company}</p>
                  <p className="mt-2 text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-headline font-bold text-foreground mb-8 flex items-center gap-3">
              <Award className="w-7 h-7 text-primary" />
              Education & Certifications
            </h3>
            <div className="space-y-6">
                {certificationsData.map((cert, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                        <Award className="w-5 h-5 text-accent"/>
                      </div>
                      <div>
                        <h4 className="font-headline font-bold">{cert.name}</h4>
                        <p className="text-foreground/70">{cert.issuer}</p>
                      </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
