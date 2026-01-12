import { Code2, Zap, Layers } from "lucide-react"

const pillars = [
  {
    icon: Code2,
    title: "Clean Engineering",
    description: "Well-structured, maintainable code following best practices",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Rapid development cycles without compromising quality",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description: "Built to grow with your business needs",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">About Us</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              Building the Future of Web
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              NeuroWeb Studio is a micro web development studio that produces high-performance, clean-coded, and
              conversion-focused web experiences using modern web technologies.
            </p>
          </div>

          {/* Abstract Visual */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-80 h-80">
              {/* Layered squares */}
              <div className="absolute inset-0 rounded-3xl border border-border rotate-6 opacity-30" />
              <div className="absolute inset-4 rounded-3xl border border-primary/30 -rotate-3" />
              <div className="absolute inset-8 rounded-3xl glass" />
              <div className="absolute inset-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <span className="text-6xl font-bold text-primary/30">NW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-16 md:mt-24 grid sm:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group p-6 md:p-8 rounded-2xl glass hover:bg-secondary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <pillar.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
