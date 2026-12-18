import { Link } from "react-router-dom"
import { useEffect } from "react"
import { ArrowRight } from "lucide-react"
import { DESIGNS } from "./designContent"
import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import ThemeToggle from "@/components/theme/ThemeToggle"

export default function DesignsPage() {
  useEffect(() => {
    document.title = "Design Concepts | Wasatch Custom Fitz"
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-sm">
        <div className="container mx-auto flex items-center gap-2 px-4 py-3">
          <SnowmanLogo className="h-8 w-8" />
          <span className="text-xl font-bold text-primary">Wasatch Custom Fitz</span>
          <span className="ml-auto text-sm text-muted-foreground">Design concepts</span>
          <ThemeToggle />
        </div>
      </header>
      <main className="container mx-auto px-4 pb-20">
        <div className="mx-auto max-w-2xl py-10 text-center">
          <h1 className="text-4xl font-bold">Three ways your website could look</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Each concept uses your real content, photos, and prices. Open one, scroll through it, then use the bar at
            the top to flip between them. Try them on your phone too.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {DESIGNS.map((d, i) => (
            <Link
              key={d.slug}
              to={`/designs/${d.slug}`}
              className="group cursor-pointer overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-xl"
            >
              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{d.name}</h2>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    Concept {i + 1}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{d.pitch}</p>
                <p className="text-sm font-medium">{d.best}</p>
                <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                  View concept <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          <Link to="/" className="cursor-pointer underline">
            View the current live site
          </Link>
        </p>
      </main>
    </div>
  )
}
