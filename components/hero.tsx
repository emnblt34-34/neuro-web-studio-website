import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const techStack = ["Next.js", "Tailwind", "Supabase", "Vercel"]

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh grid-pattern" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-balance">
              Modern Web Experiences
              <span className="block text-primary mt-2">Engineered for Speed</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We build fast, modern, and scalable web projects with Next.js + Tailwind.
            </p>

            {/* CTAs - Updated to use Link */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg text-base px-8"
              >
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-secondary rounded-lg text-base px-8 bg-transparent"
              >
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>

            {/* Tech Stack Badges */}
            <div className="mt-10 flex flex-wrap gap-3 justify-center lg:justify-start">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-sm font-medium bg-secondary/50 text-muted-foreground rounded-lg border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Abstract Visual */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Abstract geometric composition */}
              <div className="relative aspect-square animate-float">
                {/* Main circle */}
                <div className="absolute inset-8 rounded-full border-2 border-primary/30" />
                <div className="absolute inset-16 rounded-full border border-primary/20" />
                <div className="absolute inset-24 rounded-full bg-primary/10" />

                {/* Floating elements */}
                <div className="absolute top-4 right-12 w-16 h-16 rounded-xl bg-primary/20 backdrop-blur-sm border border-primary/30 rotate-12" />
                <div className="absolute bottom-8 left-8 w-20 h-20 rounded-2xl glass rotate-[-8deg]" />
                <div className="absolute top-1/3 left-4 w-12 h-12 rounded-lg bg-primary/30" />

                {/* Center logo emphasis */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-2xl glass flex items-center justify-center">
                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
                      <circle cx="20" cy="20" r="18" stroke="#1E90FF" strokeWidth="2" fill="none" />
                      <circle cx="20" cy="12" r="3" fill="#1E90FF" />
                      <circle cx="12" cy="26" r="3" fill="#1E90FF" />
                      <circle cx="28" cy="26" r="3" fill="#1E90FF" />
                      <line x1="20" y1="15" x2="14" y2="24" stroke="#1E90FF" strokeWidth="1.5" />
                      <line x1="20" y1="15" x2="26" y2="24" stroke="#1E90FF" strokeWidth="1.5" />
                      <line x1="15" y1="26" x2="25" y2="26" stroke="#1E90FF" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
