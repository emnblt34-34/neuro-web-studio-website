"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const portfolioItems = [
  {
    id: 1,
    title: "Startup Landing Page",
    category: "Landing Page",
    description: "A high-converting landing page for a SaaS startup with animated hero section and pricing table.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    image: "/images/portfolio-landing.png",
  },
  {
    id: 2,
    title: "Corporate Website",
    category: "Business",
    description: "Multi-page corporate website with CMS integration, blog module, and contact forms.",
    tech: ["Next.js", "Supabase", "Tailwind CSS"],
    image: "/images/portfolio-corporate.png",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    category: "Dashboard",
    description: "Real-time analytics dashboard with customizable widgets and data visualization.",
    tech: ["Next.js", "Recharts", "Supabase"],
    image: "/images/portfolio-analytics.png",
  },
  {
    id: 4,
    title: "E-commerce UI",
    category: "E-commerce",
    description: "Modern e-commerce interface with product filtering, cart functionality, and checkout flow.",
    tech: ["Next.js", "Tailwind CSS", "Stripe"],
    image: "/images/portfolio-ecommerce.png",
  },
]

export function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<(typeof portfolioItems)[0] | null>(null)

  return (
    <section id="portfolio" className="py-20 md:py-32 relative bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Portfolio</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Our Recent Work
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Explore our latest projects and see what we can build for you
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="aspect-[4/3] bg-secondary/50 relative overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <span className="text-xs text-primary font-medium">{item.category}</span>
                <h3 className="mt-1 font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-4 py-2 bg-background/90 rounded-lg text-sm font-medium text-foreground">
                  View Case
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 md:p-8">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video relative rounded-lg overflow-hidden mb-4">
              <Image
                src={selectedItem.image || "/placeholder.svg"}
                alt={selectedItem.title}
                fill
                className="object-cover object-top"
              />
            </div>

            <span className="text-xs text-primary font-medium">{selectedItem.category}</span>
            <h3 className="mt-2 text-2xl font-bold text-foreground">{selectedItem.title}</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{selectedItem.description}</p>

            <div className="mt-6">
              <span className="text-sm text-muted-foreground">Technologies used:</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedItem.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
                <Link href="/contact">
                  Start Similar Project
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" onClick={() => setSelectedItem(null)} className="rounded-lg">
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
