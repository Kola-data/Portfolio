import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Code, Globe, Briefcase, GraduationCap } from "lucide-react"

export function CVSection() {
  const skills = {
    Languages: ["JavaScript", "Go", "Python", "TypeScript", "SQL"],
    Frontend: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    Backend: ["Node.js", "Express", "Gin (Go)", "REST APIs", "GraphQL", "FastAPI (Python)", "Flask (Python)", "PHP"],
    Databases: ["MySQL", "PostgreSQL", "SQLite", "MongoDB"],
    "Tools & Others": ["Git & Github", "Docker", "Linux", "VPS Hosting", "CI/CD", "etc..."],
  }

  const languages = [
    { name: "English", level: "Very well speaking and understanding" },
    { name: "Kinyarwanda", level: "Native" },
  ]

  const experience = [
    {
      title: "Full Stack Developer",
      company: "Kwolalabs",
      period: "2022 - Present",
      description:
        "Developing scalable web applications and helping businesses transition online with custom software solutions.",
    },
    {
      title: "Software Development",
      company: "Freelance",
      period: "2019 - 2022",
      description: "Started programming journey, building foundational skills in web development and problem-solving.",
    },
  ]

  const education = [
    
    {
      degree: "Computer Science",
      institution: "University of Kigali",
      period: "2024 - Present",
      status: "In Progress",
    },
    {
      degree: "Software Development",
      institution: "Collage Baptiste de Ngarama",
      period: "2019 - 2022",
      status: "Completed",
    },
  ]

  return (
    <section id="cv" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Curriculum Vitae</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive overview of my technical skills, experience, and qualifications
          </p>
          <Button className="mt-6 bg-primary hover:bg-primary/90" size="lg">
            <Download className="h-4 w-4 mr-2" />
            Download CV
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Experience
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <h3 className="font-semibold text-lg">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                  <p className="text-sm text-foreground">{exp.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary/20 pl-4">
                  <h3 className="font-semibold text-lg">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                    <Badge variant="secondary" className="text-xs">
                      {edu.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Technical Skills */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5 text-primary" />
              Technical Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="font-semibold mb-3 text-foreground">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Languages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Languages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-medium">{lang.name}</span>
                  <Badge variant="secondary">{lang.level}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
