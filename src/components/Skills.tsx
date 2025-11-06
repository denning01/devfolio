import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Server, Globe, ShieldCheck, PenTool, GitBranch } from "lucide-react";

const skillsData = {
  "Programming Languages": { icon: <Code className="w-6 h-6 text-primary" />, list: ["Python", "JavaScript", "SQL", "PHP"] },
  "Frameworks & Libraries": { icon: <Server className="w-6 h-6 text-primary" />, list: ["Django", "Flask", "React", "Yii", "Laravel"] },
  "Databases": { icon: <Database className="w-6 h-6 text-primary" />, list: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"] },
  "Web Technologies": { icon: <Globe className="w-6 h-6 text-primary" />, list: ["HTML5", "CSS3", "REST APIs", "JSON", "AJAX"] },
  "Tools & Platforms": { icon: <GitBranch className="w-6 h-6 text-primary" />, list: ["Git/GitHub", "Docker", "Railway", "Postman", "VS Code"] },
  "Security & Authentication": { icon: <ShieldCheck className="w-6 h-6 text-primary" />, list: ["JWT", "OAuth", "Secure Coding Practices"] },
  "Other Skills": { icon: <PenTool className="w-6 h-6 text-primary" />, list: ["ORM (SQLAlchemy)", "Data Modeling", "Unit Testing", "UI/UX Design"] },
};

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Technical Skills</h2>
          <p className="text-lg text-foreground/80 mt-2">A showcase of my technical proficiencies.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsData).map(([category, { icon, list }]) => (
            <Card key={category} className="shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:shadow-2xl hover:-translate-y-2">
              <CardHeader className="flex flex-row items-center gap-4">
                {icon}
                <CardTitle className="font-headline text-xl">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {list.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
