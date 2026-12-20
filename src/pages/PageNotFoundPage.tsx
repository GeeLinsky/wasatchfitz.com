import { Button } from "@/components/ui/button"
import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import ThemeToggle from "@/components/theme/ThemeToggle"
import { Home } from "lucide-react"
import { useEffect } from "react"
import { Link } from "react-router-dom"

const PageNotFoundPage = () => {
  // Unknown addresses load this page with a normal 200 response, so tell search engines not to index them
  useEffect(() => {
    const meta = document.createElement("meta")
    meta.name = "robots"
    meta.content = "noindex"
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <SnowmanLogo className="h-16 w-16" />
        </div>

        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>

        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link to="/">
            <Home className="h-4 w-4" />
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default PageNotFoundPage
