import { Card, CardContent } from "@/components/ui/card"
import { Calendar, GraduationCap, Briefcase } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate about creating software solutions that make a real difference for businesses
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Experience</h3>
              <p className="text-muted-foreground">Started development in 2019, professional work since 2022</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-muted-foreground">Software Development (2019 - 2022)</p>
              <p className="text-muted-foreground">Computer Science student (2024 - present)</p>
              
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Focus</h3>
              <p className="text-muted-foreground">Business problem-solving through scalable software</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-foreground leading-relaxed text-pretty">
            I specialize in helping businesses transition online and scale their operations through custom software
            solutions. My approach focuses on understanding core business challenges and delivering practical, scalable
            solutions that drive real results.
          </p>
        </div>
      </div>
    </section>
  )
}
