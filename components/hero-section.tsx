"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Code, Zap } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Code className="h-8 w-8 text-primary" />
            <Zap className="h-6 w-6 text-accent" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
            <span className="text-foreground">Emmanuel</span> <span className="text-primary">Rutayisire</span>
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-balance">
            Transforming Business Challenges into Scalable Solutions
          </p>

          <p className="text-lg text-foreground mb-10 max-w-2xl mx-auto text-pretty">
            Full Stack Developer helping businesses improve and start working online. I solve complex problems with
            innovative software solutions that scale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3"
            >
              Get In Touch
            </Button>
          </div>

          <div className="mt-16 animate-bounce">
            <ArrowDown className="h-6 w-6 text-muted-foreground mx-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
