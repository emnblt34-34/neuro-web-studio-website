"use client"

import { Button } from "@/components/ui/button"
import { Check, Minus } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Basic",
    price: "$150",
    description: "Perfect for simple landing pages",
    features: {
      landing: true,
      responsive: true,
      animations: false,
      analytics: false,
      cms: false,
      optimization: false,
    },
  },
  {
    name: "Standard",
    price: "$230",
    description: "Great for professional websites",
    features: {
      landing: true,
      responsive: true,
      animations: true,
      analytics: true,
      cms: false,
      optimization: false,
    },
    featured: true,
  },
  {
    name: "Premium",
    price: "$350",
    description: "Complete solution with CMS",
    features: {
      landing: true,
      responsive: true,
      animations: true,
      analytics: true,
      cms: true,
      optimization: true,
    },
  },
]

const featureLabels = {
  landing: "Page Landing",
  responsive: "Responsive Design",
  animations: "Animations",
  analytics: "Analytics",
  cms: "CMS Integration",
  optimization: "Performance Optimization",
}

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Pricing</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">Choose the plan that fits your needs</p>
        </div>

        {/* Mobile: Stacked Cards */}
        <div className="mt-12 md:hidden space-y-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-2xl border ${
                plan.featured ? "border-primary bg-primary/5" : "border-border glass"
              }`}
            >
              {plan.featured && (
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full mb-4">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-4">
                <span className="text-4xl font-bold text-primary">{plan.price}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {Object.entries(plan.features).map(([key, value]) => (
                  <li key={key} className="flex items-center gap-3 text-sm">
                    {value ? (
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    ) : (
                      <Minus className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
                    )}
                    <span className={value ? "text-foreground" : "text-muted-foreground/50"}>
                      {featureLabels[key as keyof typeof featureLabels]}
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
                <Link href="/contact">Get Started</Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Desktop: Comparison Table */}
        <div className="mt-12 hidden md:block overflow-hidden rounded-2xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="p-6 text-left text-sm font-medium text-muted-foreground">Features</th>
                {plans.map((plan) => (
                  <th key={plan.name} className="p-6 text-center">
                    <div className="space-y-1">
                      {plan.featured && (
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                          Popular
                        </span>
                      )}
                      <div className="text-lg font-bold text-foreground">{plan.name}</div>
                      <div className="text-3xl font-bold text-primary">{plan.price}</div>
                      <div className="text-xs text-muted-foreground">{plan.description}</div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(featureLabels).map(([key, label], index) => (
                <tr key={key} className={index % 2 === 0 ? "bg-secondary/10" : ""}>
                  <td className="p-4 text-sm text-foreground">{label}</td>
                  {plans.map((plan) => (
                    <td key={plan.name} className="p-4 text-center">
                      {plan.features[key as keyof typeof plan.features] ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <Minus className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-border">
                <td className="p-6"></td>
                {plans.map((plan) => (
                  <td key={plan.name} className="p-6 text-center">
                    <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-8">
                      <Link href="/contact">Get Started</Link>
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
