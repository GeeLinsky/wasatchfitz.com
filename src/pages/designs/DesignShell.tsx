import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { ReactNode } from "react"
import { DESIGNS } from "./designContent"

export default function DesignShell({ slug, children }: { slug: string; children: ReactNode }) {
  const index = DESIGNS.findIndex(d => d.slug === slug)
  const prev = DESIGNS[(index - 1 + DESIGNS.length) % DESIGNS.length]
  const next = DESIGNS[(index + 1) % DESIGNS.length]
  return (
    <>
      <div className="sticky top-0 z-[100] flex h-9 items-center justify-between gap-2 bg-black px-3 text-xs text-white">
        <Link to="/designs" className="flex cursor-pointer items-center gap-1 font-medium hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> All designs
        </Link>
        <span className="hidden text-white/60 sm:inline">
          Concept {index + 1} of {DESIGNS.length}: <span className="text-white">{DESIGNS[index].name}</span>
        </span>
        <span className="flex items-center gap-3">
          <Link to={`/designs/${prev.slug}`} className="cursor-pointer hover:underline">
            ← {prev.name}
          </Link>
          <Link to={`/designs/${next.slug}`} className="flex cursor-pointer items-center gap-1 hover:underline">
            {next.name} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </span>
      </div>
      {children}
    </>
  )
}
