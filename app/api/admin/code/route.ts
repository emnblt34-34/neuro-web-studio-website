import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// Predefined code snippets for viewing
const codeSnippets: { [key: string]: string } = {
  "app/page.tsx": `import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Footer />
    </main>
  )
}`,
  "app/services/page.tsx": `import { Header } from "@/components/header"
import { Services } from "@/components/services"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Services />
      <Footer />
    </main>
  )
}`,
  "app/portfolio/page.tsx": `import { Header } from "@/components/header"
import { Portfolio } from "@/components/portfolio"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Portfolio />
      <Footer />
    </main>
  )
}`,
  "app/pricing/page.tsx": `import { Header } from "@/components/header"
import { Pricing } from "@/components/pricing"
import { Footer } from "@/components/footer"

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Pricing />
      <Footer />
    </main>
  )
}`,
  "app/contact/page.tsx": `import { Header } from "@/components/header"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Contact />
      <Footer />
    </main>
  )
}`,
  "components/header.tsx": `"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from 'lucide-react'
import { Logo } from "./logo"
import { ThemeToggle } from "./theme-toggle"

const navItems = [
  { name: "HOME", href: "/" },
  { name: "SERVICES", href: "/services" },
  { name: "PORTFOLIO", href: "/portfolio" },
  { name: "PRICING", href: "/pricing" },
  { name: "CONTACT", href: "/contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      {/* Header content */}
    </header>
  )
}`,
  "components/footer.tsx": `import Link from "next/link"
import { Logo } from "./logo"
import { Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      {/* Footer content */}
    </footer>
  )
}`,
  "components/hero.tsx": `"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from 'lucide-react'
import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Hero content */}
    </section>
  )
}`,
  "components/about.tsx": `export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      {/* About content */}
    </section>
  )
}`,
  "components/services.tsx": `"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  // Service items
]

export function Services() {
  return (
    <section className="py-24 pt-32">
      {/* Services content */}
    </section>
  )
}`,
  "components/portfolio.tsx": `"use client"

import { useState } from "react"
import Image from "next/image"

const projects = [
  // Portfolio items
]

export function Portfolio() {
  return (
    <section className="py-24 pt-32">
      {/* Portfolio content */}
    </section>
  )
}`,
  "components/pricing.tsx": `"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from 'lucide-react'

const packages = [
  // Pricing packages
]

export function Pricing() {
  return (
    <section className="py-24 pt-32">
      {/* Pricing content */}
    </section>
  )
}`,
  "components/contact.tsx": `"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  return (
    <section className="py-24 pt-32">
      {/* Contact form */}
    </section>
  )
}`,
  "components/logo.tsx": `import Image from "next/image"
import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image src="/images/logo.png" alt="NeuroWeb Studio" width={32} height={32} />
      <div className="flex flex-col">
        <span className="font-bold text-lg text-foreground">NeuroWeb</span>
        <span className="text-xs text-primary -mt-1">Studio</span>
      </div>
    </Link>
  )
}`,
  "app/globals.css": `@import "tailwindcss";

@theme inline {
  --font-sans: "Inter", "Inter Fallback";
  --font-mono: "JetBrains Mono", monospace;
  
  --color-background: #000000;
  --color-foreground: #ffffff;
  --color-primary: #1E90FF;
  --color-muted: #1a1a1a;
  --color-border: #333333;
}

/* Additional styles... */`,
}

export async function GET(request: Request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")

  if (session?.value !== "authenticated") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const file = searchParams.get("file") || "app/page.tsx"

  const code = codeSnippets[file] || "// File not found or not available for viewing"

  return NextResponse.json({ code })
}
