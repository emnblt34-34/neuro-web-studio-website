import { Header } from "@/components/header"
import { Portfolio } from "@/components/portfolio"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <Portfolio />
      </div>
      <Footer />
    </main>
  )
}
