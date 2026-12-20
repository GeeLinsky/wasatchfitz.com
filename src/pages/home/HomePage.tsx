import { useEffect, useId, useRef, useState } from "react"
import { LazyMotion, MotionConfig, domAnimation, useReducedMotion, useScroll, useTransform } from "motion/react"
import * as m from "motion/react-m"
import type { UseScrollOptions } from "motion/react"
import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import { SiApple, SiGoogle } from "@icons-pack/react-simple-icons"
import ThemeToggle from "@/components/theme/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Check,
  CheckCircle,
  Clock,
  Copy,
  Info,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Ruler,
} from "lucide-react"
import { useAfterHours } from "./useAfterHours"
import { logEvent } from "@/utils/analytics"
import {
  ABOUT,
  ADDITIONAL,
  BUSINESS,
  HOW_INTRO,
  isWinterSeason,
  MISSION,
  NOTICE,
  PHOTOS,
  PRODUCTS,
  PROCESS,
  REVIEWS,
  SERVICES,
  STEPS,
  STEPS_NOTE,
  WHY,
} from "./designContent"
import { AfterHoursDialog, HoursList, Notice, PolicyDialog, Stars } from "./designParts"

const BTN = "rounded-full bg-primary font-bold text-primary-foreground transition hover:bg-primary/90"
const NAV = [
  { label: "How it works", id: "how" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "Reviews", id: "reviews" },
  { label: "Visit", id: "visit" },
]
const HIGHLIGHT_ICONS = [Award, Ruler, Mountain]

const EASE = [0.22, 1, 0.36, 1] as const
const FADE_TO_BLACK = "linear-gradient(to top, rgb(0 0 0 / 0.1), rgb(0 0 0 / 0.75) 50%, #000)"
const USER_INPUT = ["wheel", "touchstart", "keydown", "pointerdown"] as const

// A small fade and lift when a card scrolls into view (once)
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -60px 0px" },
  transition: { duration: 0.5, ease: EASE, delay: delay * 0.5 },
})

// Background photo that drifts slower than the page as you scroll
function ParallaxBg({
  photo,
  offset,
  range,
  priority = false,
}: {
  photo: { src: string; srcSet: string }
  priority?: boolean
  offset: NonNullable<UseScrollOptions["offset"]>
  range: [string, string]
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const y = useTransform(scrollYProgress, [0, 1], range)
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <m.img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="100vw"
        alt=""
        fetchPriority={priority ? "high" : undefined}
        style={{ y: reduce ? "0%" : y }}
        className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover"
      />
    </div>
  )
}

const MAP_LINK =
  "inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium transition hover:bg-muted/70 dark:bg-white/10 dark:hover:bg-white/15"

// Anything with a data-track attribute is counted when clicked
function trackClick(e: React.MouseEvent) {
  const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]")
  if (el?.dataset.track) logEvent(el.dataset.track, { where: el.dataset.where ?? "" })
}

// Copies the street address so it can be pasted into a maps app, a text, or a GPS
function CopyAddressButton({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      // Clipboard blocked (for example by browser settings): the address is still on screen to select
    }
  }
  return (
    <>
      <button type="button" onClick={copy} data-track="copy_address" className={MAP_LINK}>
        {copied ? (
          <Check className="h-4 w-4 text-primary" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy address"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Address copied" : ""}
      </span>
    </>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 text-xs font-bold uppercase tracking-[0.3em] ${light ? "text-white/70" : "text-primary"}`}>
      {children}
    </p>
  )
}

function ReviewCard({ name, text, delay = 0 }: { name: string; text: string; delay?: number }) {
  const [open, setOpen] = useState(false)
  const quoteId = useId()
  const long = text.length > 340
  return (
    <m.figure {...reveal(delay)} className="flex flex-col rounded-3xl border border-border bg-background p-7 shadow-sm">
      <Stars />
      <blockquote
        id={quoteId}
        className={`mt-5 flex-1 font-serif text-[17px] leading-relaxed text-foreground/85 ${
          long && !open ? "line-clamp-[9]" : ""
        }`}
      >
        {text}
      </blockquote>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={quoteId}
          onClick={() => setOpen(o => !o)}
          className="mt-1 inline-flex min-h-11 cursor-pointer items-center self-start text-sm font-semibold text-primary hover:underline"
        >
          {open ? "Show less" : "Read the full review"}
        </button>
      )}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-5 font-bold">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--dark-blue)] text-sm text-white">
          {name[0]}
        </span>
        {name}
      </figcaption>
    </m.figure>
  )
}

// Distance from the top of the page, ignoring CSS transforms (reveal animations shift elements by a few pixels)
function pageTop(el: HTMLElement) {
  let top = 0
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop
  return top
}

// Scroll so a section's content starts just under the sticky header, skipping the section's own top padding.
// This measures the section itself, never its heading: a heading inside a sticky column (How It Works) reports
// its pinned position, which would land the page too far down when you arrive from below.
function scrollToSection(id: string, behavior: ScrollBehavior) {
  if (id === "top") return window.scrollTo({ top: 0, behavior })
  const section = document.getElementById(id)
  if (!section) return
  const padding = parseFloat(getComputedStyle(section).paddingTop) || 0
  window.scrollTo({ top: pageTop(section) + padding - 60 - 24, behavior })
}

// Scroll to a section and put it in the address bar (#how, #services, ...) so it can be shared.
// replaceState keeps the Back button from having to step through every section you clicked.
function navigateToSection(id: string) {
  scrollToSection(id, "smooth")
  const url = id === "top" ? window.location.pathname + window.location.search : `#${id}`
  window.history.replaceState(window.history.state, "", url)
}

// Section link click
function goTo(e: React.MouseEvent, id: string) {
  e.preventDefault()
  navigateToSection(id)
}

// The section links live in a slide-out menu on phones and tablets, where the header has no room for them
function MobileMenu() {
  const [open, setOpen] = useState(false)
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setOpen(false)
    // Wait for the menu to finish closing: while it is open the page behind it cannot scroll
    window.setTimeout(() => navigateToSection(id), 300)
  }
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9 lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="page-focus w-4/5 max-w-sm">
        <SheetHeader>
          <SheetTitle className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {BUSINESS.name}
          </SheetTitle>
          <SheetDescription className="sr-only">Jump to a section of the page or book an appointment</SheetDescription>
        </SheetHeader>
        <nav aria-label="Page sections" className="flex flex-col px-4">
          {NAV.map(n => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={e => go(e, n.id)}
              className="border-b border-border py-4 text-xl font-semibold"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 p-4">
          <a
            href={BUSINESS.bookHref}
            data-track="book_click"
            data-where="menu"
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN} px-6 py-3.5 text-center text-lg`}
          >
            Book Appointment
          </a>
          <a
            href={BUSINESS.phoneHref}
            data-track="phone_click"
            data-where="menu"
            className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-lg font-semibold"
          >
            <Phone className="h-5 w-5" /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default function HomePage() {
  const ah = useAfterHours()
  const [scrolled, setScrolled] = useState(false)
  const inSeason = isWinterSeason()

  // Opening the page at /#services (or editing the hash) scrolls to that section. While the page is
  // still settling (fonts, images, the browser's own jump to the anchor) the position is re-applied, until you
  // scroll or press a key yourself or about three seconds pass.
  useEffect(() => {
    const target = () => {
      const id = window.location.hash.slice(1)
      return id && document.getElementById(id) ? id : null
    }
    const align = (behavior: ScrollBehavior) => {
      const id = target()
      if (id) scrollToSection(id, behavior)
    }
    const onHashChange = () => align("smooth")
    window.addEventListener("hashchange", onHashChange)

    const cleanups: Array<() => void> = [() => window.removeEventListener("hashchange", onHashChange)]
    if (target()) {
      let settling = true
      const realign = () => settling && align("instant")
      const stop = () => {
        settling = false
        observer.disconnect()
        for (const type of USER_INPUT) window.removeEventListener(type, stop)
      }
      const observer = new ResizeObserver(realign)
      observer.observe(document.body)
      realign()
      document.fonts.ready.then(realign)
      window.addEventListener("load", realign, { once: true })
      for (const type of USER_INPUT) window.addEventListener(type, stop, { passive: true })
      const timer = window.setTimeout(stop, 3000)
      cleanups.push(
        stop,
        () => window.clearTimeout(timer),
        () => window.removeEventListener("load", realign),
      )
    }
    return () => cleanups.forEach(fn => fn())
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    const root = document.documentElement
    const prev = root.style.scrollBehavior
    root.style.scrollBehavior = "smooth"
    return () => {
      window.removeEventListener("scroll", onScroll)
      root.style.scrollBehavior = prev
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="page-focus bg-background font-sans text-foreground" onClickCapture={trackClick}>
          {/* Header */}
          <header
            className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
              scrolled
                ? "border-border bg-background/90 text-foreground backdrop-blur-sm"
                : "border-transparent bg-transparent text-white"
            }`}
          >
            <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-2 px-4 min-[360px]:gap-4 sm:px-6">
              <a href="#top" onClick={e => goTo(e, "top")} className="flex min-w-0 items-center gap-2">
                <SnowmanLogo alt="Snowman logo" className="h-9 w-9 shrink-0" />
                <span className="truncate whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] max-[359px]:text-[10px] max-[359px]:tracking-[0.08em] sm:text-sm sm:tracking-[0.25em]">
                  {BUSINESS.name}
                </span>
              </a>
              <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
                {NAV.map(n => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={e => goTo(e, n.id)}
                    className="opacity-80 transition hover:opacity-100"
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
              <span
                className={`flex items-center gap-2 [&_button]:cursor-pointer ${
                  scrolled ? "" : "[&_button]:text-white [&_button:hover]:bg-white/20 [&_button:hover]:text-white"
                }`}
              >
                <ThemeToggle />
                <a
                  href={BUSINESS.bookHref}
                  data-track="book_click"
                  data-where="header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN} hidden px-5 py-2 text-sm sm:block`}
                >
                  Book Appointment
                </a>
                <MobileMenu />
              </span>
            </div>
          </header>

          <main id="main">
            {/* Hero */}
            <section id="top" className="relative -mt-[61px] flex min-h-[90vh] items-end text-white">
              <ParallaxBg priority photo={PHOTOS.hero} offset={["start start", "end start"]} range={["0%", "5%"]} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
              <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
                <div>
                  <p className="mb-5 inline-block rounded-full bg-[var(--dark-blue)] px-4 py-1.5 text-sm font-semibold text-white">
                    {BUSINESS.badge}
                  </p>
                  <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl lg:text-8xl">
                    {BUSINESS.tagline}
                  </h1>
                  <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">{BUSINESS.blurb}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a
                      href={BUSINESS.bookHref}
                      data-track="book_click"
                      data-where="hero"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${BTN} flex items-center gap-2 px-8 py-4 text-lg`}
                    >
                      Schedule Your Fitting <ArrowRight className="h-5 w-5" />
                    </a>
                    <a
                      href={BUSINESS.phoneHref}
                      data-track="phone_click"
                      data-where="hero"
                      className="flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-lg font-semibold transition hover:bg-white/10"
                    >
                      <Phone className="h-5 w-5" /> {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Booking and communication notice, near the top like on the current home page */}
            <section className="mx-auto max-w-4xl px-6 pt-12 md:pt-16">
              <Notice onOpenAfterHours={() => ah.setOpen(true)} />
            </section>

            {/* Mission */}
            <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
              <Eyebrow>Our Mission</Eyebrow>
              <p className="text-2xl font-semibold leading-snug tracking-tight md:text-4xl md:leading-snug">
                {MISSION}
              </p>
            </section>

            {/* How it works */}
            <section
              id="how"
              className="mx-auto grid max-w-6xl gap-14 px-6 pt-8 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1fr_1.2fr]"
            >
              <div className="lg:sticky lg:top-[84px] lg:self-start">
                <h2 className="text-4xl font-black tracking-tight md:text-6xl">How It Works</h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{HOW_INTRO}</p>
                <a
                  href={BUSINESS.bookHref}
                  data-track="book_click"
                  data-where="how"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN} mt-8 inline-flex items-center gap-2 px-7 py-3.5`}
                >
                  <CalendarCheck className="h-5 w-5" /> Book online
                </a>
              </div>
              <ol className="space-y-5">
                {STEPS.map(s => (
                  <li key={s.title} className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                    <h3 className="text-2xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">{s.tag}</p>
                    {s.body.map(para => (
                      <p key={para} className="mt-3 leading-relaxed text-muted-foreground">
                        {para}
                      </p>
                    ))}
                  </li>
                ))}
                <li className="rounded-3xl border border-primary/30 bg-primary/5 p-5 sm:p-7">
                  <p className="leading-relaxed">{STEPS_NOTE}</p>
                </li>
              </ol>
            </section>

            {/* Services */}
            <section id="services" className="border-y border-border bg-card px-6 py-16 md:py-24">
              <div className="mx-auto max-w-6xl">
                <h2 className="text-4xl font-black tracking-tight md:text-6xl">Services &amp; Pricing</h2>
                <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {SERVICES.map((s, i) => (
                    <m.div
                      key={s.name}
                      {...reveal((i % 3) * 0.1)}
                      className="relative flex flex-col rounded-3xl border border-border bg-background p-7"
                    >
                      <h3 className="text-xl font-bold">{s.name}</h3>
                      <p className="text-sm text-muted-foreground">{s.note}</p>
                      <div className="mt-5 text-4xl font-black tracking-tight text-primary">{s.price}</div>
                      {s.priceNote && <div className="text-sm text-muted-foreground">{s.priceNote}</div>}
                      {s.body && (
                        <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                          {s.body.map(para => (
                            <p key={para}>{para}</p>
                          ))}
                        </div>
                      )}
                      {s.bullets.length > 0 && (
                        <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
                          {s.bullets.map(b => (
                            <li key={b} className="flex items-center gap-2.5">
                              <CheckCircle className="h-4 w-4 shrink-0 text-primary" /> {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </m.div>
                  ))}
                </div>
                <div className="mt-10 rounded-3xl border border-border bg-background p-7 md:p-9">
                  <h3 className="text-2xl font-bold">Additional Services</h3>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {ADDITIONAL.map(a => (
                      <span key={a.name} className="rounded-full border border-border bg-card px-5 py-2.5 text-sm">
                        <span className="font-semibold">{a.name}</span>
                        {a.note && <span className="text-muted-foreground"> · {a.note}</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Products */}
            <section className="relative text-white">
              <img
                src={PHOTOS.productsBg.src}
                srcSet={PHOTOS.productsBg.srcSet}
                sizes="100vw"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/65" />
              <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
                <h2 className="text-center text-4xl font-black tracking-tight md:text-6xl">{PRODUCTS.title}</h2>
                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {PRODUCTS.items.map((p, i) => (
                    <m.div
                      key={p.name}
                      {...reveal(i * 0.1)}
                      className="rounded-3xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-sm"
                    >
                      <img src={p.img} alt={p.alt} className="mb-5 h-52 w-full object-contain" />
                      <h3 className="mb-2 text-lg font-bold">{p.name}</h3>
                      <p className="text-sm leading-relaxed text-white/85">{p.body}</p>
                    </m.div>
                  ))}
                </div>
                <div className="mt-14 text-center">
                  <p className="mb-5 text-white/90">{PRODUCTS.footer}</p>
                  <a
                    href={BUSINESS.bookHref}
                    data-track="book_click"
                    data-where="products"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BTN} inline-block px-8 py-4 text-lg`}
                  >
                    {PRODUCTS.cta}
                  </a>
                </div>
              </div>
            </section>

            {/* Process */}
            <section id="process" className="bg-card px-6 py-16 md:py-24">
              <div className="mx-auto max-w-6xl">
                <h2 className="max-w-2xl text-4xl font-black tracking-tight md:text-6xl">{PROCESS.title}</h2>
                <div className="mt-14 grid gap-6 md:grid-cols-3">
                  {PROCESS.items.map((p, i) => (
                    <m.div
                      key={p.name}
                      {...reveal(i * 0.12)}
                      className="group relative overflow-hidden rounded-3xl bg-black"
                    >
                      {/* The shade is made by fading the photo into the black card behind it, so there is one layer to round off. A
                          separate dark overlay got its own anti-aliased edge and left a light line on the corners in dark mode. */}
                      <div
                        aria-hidden="true"
                        className="h-[26rem] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105 md:h-[30rem]"
                        style={{
                          backgroundImage: `url(${p.img})`,
                          maskImage: FADE_TO_BLACK,
                          WebkitMaskImage: FADE_TO_BLACK,
                        }}
                      />
                      <img src={p.img} alt={p.alt} className="sr-only" />
                      <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                        <span className="text-sm font-bold tracking-widest text-primary">0{i + 1}</span>
                        <h3 className="mt-1 text-2xl font-bold">{p.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/85">{p.body}</p>
                      </div>
                    </m.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Why + About */}
            <section className="bg-[var(--dark-blue)] px-6 py-16 text-white md:py-24">
              <div className="mx-auto max-w-4xl">
                <Eyebrow light>{WHY.title}</Eyebrow>
                <p className="font-serif text-2xl italic leading-relaxed md:text-3xl md:leading-relaxed">{WHY.quote}</p>
              </div>
            </section>
            <section className="px-6 py-16 md:py-24">
              <div className="mx-auto max-w-4xl text-center">
                <h2 className="text-4xl font-black tracking-tight text-primary md:text-6xl">{ABOUT.title}</h2>
                <p className="mt-8 text-xl leading-relaxed text-muted-foreground md:text-2xl md:leading-relaxed">
                  {ABOUT.body}
                </p>
              </div>
              <div className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden rounded-3xl bg-white/20 text-white shadow-xl md:grid-cols-3">
                {ABOUT.highlights.map((t, i) => {
                  const Icon = HIGHLIGHT_ICONS[i]
                  return (
                    <div key={t.title} className="flex items-start gap-4 bg-[var(--dark-blue)] p-6">
                      <Icon className="mt-0.5 h-7 w-7 shrink-0 text-white/90" />
                      <div>
                        <p className="font-bold">{t.title}</p>
                        <p className="mt-1 text-sm leading-snug text-white/75">{t.body}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Reviews */}
            <section id="reviews" className="bg-card px-6 py-16 md:py-24">
              <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="text-4xl font-black tracking-tight md:text-6xl">{REVIEWS.title}</h2>
                </div>
                <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
                  {REVIEWS.items.map((r, i) => (
                    <ReviewCard key={r.name} name={r.name} text={r.text} delay={i * 0.12} />
                  ))}
                </div>
              </div>
            </section>

            {/* Visit */}
            <section id="visit" className="border-t border-border px-6 py-16 md:py-24">
              <div className="mx-auto max-w-6xl">
                <h2 className="text-4xl font-black tracking-tight md:text-6xl">Visit Our Shop</h2>
                <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
                  <img
                    src={PHOTOS.banner}
                    alt="Wasatch Custom Fitz Boot Fitting Logo"
                    className="w-full rounded-3xl shadow-xl lg:sticky lg:top-24"
                  />
                  <div className="min-w-0 space-y-5">
                    <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                      <h3 className="flex items-center gap-2 text-lg font-bold">
                        <MapPin className="h-5 w-5 text-primary" /> Location
                      </h3>
                      <p className="mt-3 font-medium">{BUSINESS.address[0]}</p>
                      <p className="text-muted-foreground">{BUSINESS.address[1]}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <a
                          href={BUSINESS.googleMaps}
                          data-track="map_click"
                          data-where="google"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={MAP_LINK}
                        >
                          <SiGoogle className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
                        </a>
                        <a
                          href={BUSINESS.appleMaps}
                          data-track="map_click"
                          data-where="apple"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={MAP_LINK}
                        >
                          <SiApple className="h-4 w-4" aria-hidden="true" /> Open in Apple Maps
                        </a>
                        <CopyAddressButton address={BUSINESS.address.join(", ")} />
                      </div>
                    </div>
                    <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                      <h3 className="flex items-center gap-2 text-lg font-bold">
                        <Mail className="h-5 w-5 text-primary" /> Contact
                      </h3>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="mt-1 flex min-h-11 items-center font-medium text-primary [overflow-wrap:anywhere]"
                      >
                        {BUSINESS.email}
                      </a>
                      <p className="mb-3 text-muted-foreground">Email for questions or concerns</p>
                      <a
                        href={BUSINESS.phoneHref}
                        data-track="phone_click"
                        data-where="visit"
                        className="flex min-h-11 items-center text-sm font-medium text-primary"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                      <p className="mt-1 text-sm text-muted-foreground">Or call if preferred</p>
                    </div>
                    <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                      <h3 className="flex items-center gap-2 text-lg font-bold">
                        <Clock className="h-5 w-5 text-primary" /> Winter Shop Hours
                      </h3>
                      <p className="mb-4 text-sm text-muted-foreground">{BUSINESS.season}</p>
                      <HoursList timeClass="text-muted-foreground" highlightToday={inSeason} />
                      <p className="mt-4 text-sm italic text-muted-foreground">{NOTICE.hoursNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Final call to action */}
            <section className="bg-primary px-6 py-14 text-center text-primary-foreground md:py-20">
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Book Your Appointment Online</h2>
              <a
                href={BUSINESS.bookHref}
                data-track="book_click"
                data-where="cta"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-lg font-bold text-primary transition hover:bg-white/90"
              >
                Schedule Your Fitting <ArrowRight className="h-5 w-5" />
              </a>
              <div className="mt-8 flex flex-col items-center gap-3 text-sm text-primary-foreground/90">
                <button
                  type="button"
                  data-track="open_after_hours"
                  className="cursor-pointer py-3 text-center hover:underline"
                  onClick={() => ah.setOpen(true)}
                >
                  <Info className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                  View After-Hours Appointments &amp; Waitlist Information
                </button>
                <PolicyDialog className="cursor-pointer py-3 text-center hover:underline">
                  <Info className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
                  View Appointment, Cancellation &amp; Refund Policy
                </PolicyDialog>
              </div>
            </section>
          </main>

          <footer className="px-6 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
              <a
                href="#top"
                onClick={e => goTo(e, "top")}
                aria-label={`${BUSINESS.name}, back to top`}
                className="flex min-w-0 items-center gap-2"
              >
                <SnowmanLogo alt="" className="h-9 w-9 shrink-0" />
                <span className="truncate whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] max-[359px]:text-[10px] max-[359px]:tracking-[0.08em] sm:text-sm sm:tracking-[0.25em]">
                  {BUSINESS.name}
                </span>
              </a>
              <span className="text-sm text-muted-foreground">
                {BUSINESS.credit.text}{" "}
                <a
                  href={BUSINESS.credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-3 text-primary underline underline-offset-4"
                >
                  {BUSINESS.credit.name}
                </a>
              </span>
            </div>
          </footer>

          <AfterHoursDialog open={ah.open} onOpenChange={ah.setOpen} />
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
