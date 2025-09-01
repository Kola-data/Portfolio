import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Home, Car } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Isonga Realty",
      description: "Real estate service provider platform helping clients manage property requests and listings",
      icon: <Home className="h-6 w-6" />,
      problems: [
        "Manual property request management",
        "Inefficient user profile handling",
        "Lack of centralized property database",
      ],
      solutions: [
        "Automated request management system",
        "Comprehensive user management",
        "Centralized property database with search",
      ],
      technologies: ["React + Vite + TypeScript", "Node.js", "MySQL", "Express",],
      link: "https://isongarealty.com/",
      status: "Production",
    },
    {
      title: "AutoSpot",
      description: "Car services provider platform streamlining vehicle service requests and management",
      icon: <Car className="h-6 w-6" />,
      problems: ["Disorganized service requests", "Poor vehicle inventory tracking", "Manual appointment scheduling"],
      solutions: [
        "Streamlined service request system",
        "Real-time vehicle inventory management",
        "Automated scheduling and notifications",
      ],
      technologies: ["Flask", "Html", "PostgreSQL", "Css"],
      link: "#",
      status: "Not Yet Production",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real-world solutions that transformed business operations and improved efficiency
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">{project.icon}</div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {project.status}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-base">{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-sm text-destructive mb-2">Problems Solved:</h4>
                    <ul className="space-y-1">
                      {project.problems.map((problem, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-destructive mt-1">•</span>
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-primary mb-2">Solutions Delivered:</h4>
                    <ul className="space-y-1">
                      {project.solutions.map((solution, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button asChild className="w-full bg-primary hover:bg-primary/90">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    View Live Project
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" asChild className="px-8 bg-transparent">
            <a
              href="https://github.com/Kola-data/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              View More on GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
