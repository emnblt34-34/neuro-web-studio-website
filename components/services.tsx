import { Button } from "@/components/ui/button"
import { Rocket, Building2, LayoutDashboard, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Rocket,
    name: "LandingPack",
    description: "Page modern landing page",
    features: ["Next.js + Tailwind", "Fast loading (<1s)", "Fully responsive", "Analytics integration"],
    delivery: "2–4 days",
    price: "$150–$350",
  },
  {
    icon: Building2,
    name: "BizWebPack",
    description: "5–10 page corporate website",
    features: ["Supabase CMS", "Blog module", "Full SEO setup", "Contact forms"],
    delivery: "7–12 days",
    price: "$450–$900",
    featured: true,
  },
  {
    icon: LayoutDashboard,
    name: "DashboardPack",
    description: "Custom dashboards & admin panels",
    features: ["KPI dashboards", "Admin panel (CRUD)", "Authentication", "API integrations"],
    delivery: "2–4 weeks",
    price: "$1500–$6000",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Services</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Packages for Every Need
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">Choose the perfect package for your project requirements</p>
        </div>

        {/* Service Cards */}
        <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.name}
              className={`group relative p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                service.featured ? "border-primary/50 bg-primary/5" : "border-border glass hover:border-primary/30"
              }`}
            >
              {service.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                    Popular
                  </span>
                </div>
              )}

              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-xl font-bold text-foreground">{service.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>

              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-foreground font-medium">{service.delivery}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Price</span>
                  <span className="text-xl font-bold text-primary">{service.price}</span>
                </div>
              </div>

              <Button
                asChild
                className="w-full mt-6 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              >
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
