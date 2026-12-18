import { useEffect, useState } from "react"
import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import ThemeToggle from "@/components/theme/ThemeToggle"
import { Phone, MapPin, Mail, Clock, CheckCircle, Info } from "lucide-react"
import { useAfterHours } from "./useAfterHours"
import DesignShell from "./DesignShell"
import {
  ABOUT,
  ADDITIONAL,
  BUSINESS,
  HOW_INTRO,
  MISSION,
  NOTICE,
  PHOTOS,
  PRODUCTS,
  PROCESS,
  REVIEWS,
  SERVICES,
  STEPS,
  WHY,
} from "./designContent"
import { AfterHoursDialog, HoursList, Notice, PolicyDialog, Stars } from "./designParts"

const BTN = "rounded-full bg-primary font-bold text-primary-foreground hover:bg-primary/90"

export default function SummitDesign() {
  const ah = useAfterHours()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <DesignShell slug="summit">
      <div className="bg-background font-sans text-foreground">
        <header
          className={`sticky top-9 z-50 border-b transition-colors duration-300 ${
            scrolled
              ? "border-border bg-background/90 text-foreground backdrop-blur-sm"
              : "border-transparent bg-transparent text-white"
          }`}
        >
          <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
            <span className="flex min-w-0 items-center gap-2">
              <SnowmanLogo alt="Snowman logo" className="h-9 w-9 shrink-0" />
              <span className="truncate whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] sm:text-sm sm:tracking-[0.25em]">
                {BUSINESS.name}
              </span>
            </span>
            <span
              className={`flex items-center gap-2 [&_button]:cursor-pointer ${
                scrolled ? "" : "[&_button]:text-white [&_button:hover]:bg-white/20 [&_button:hover]:text-white"
              }`}
            >
              <ThemeToggle />
              <a href={BUSINESS.bookHref} className={`${BTN} hidden px-5 py-2 text-sm sm:block`}>
                Book Appointment
              </a>
            </span>
          </div>
        </header>
        {/* Hero */}
        <section className="relative -mt-[61px] flex min-h-[80vh] items-end text-white">
          <img src={PHOTOS.hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-28">
            <p className="mb-4 inline-block rounded-full bg-[var(--dark-blue)] px-4 py-1 text-sm font-semibold text-white">
              {BUSINESS.badge}
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] md:text-7xl">{BUSINESS.tagline}</h1>
            <p className="mt-6 max-w-2xl text-lg text-white/85">{BUSINESS.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={BUSINESS.bookHref} className={`${BTN} px-8 py-4 text-lg`}>
                Schedule Your Fitting
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-lg font-semibold hover:bg-white/10"
              >
                <Phone className="h-5 w-5" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* Notice */}
        <section className="mx-auto max-w-4xl px-6 py-16">
          <Notice onOpenAfterHours={() => ah.setOpen(true)} />
        </section>

        {/* Mission */}
        <section className="border-y border-border bg-card px-6 py-20 text-center">
          <h2 className="text-4xl font-black text-primary md:text-5xl">Our Mission</h2>
          <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-muted-foreground">{MISSION}</p>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-4xl font-black md:text-6xl">How It Works</h2>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">{HOW_INTRO}</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-8">
                <div className="text-6xl font-black text-primary/80">0{i + 1}</div>
                <h3 className="mt-4 text-2xl font-bold">{s.title}</h3>
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{s.tag}</p>
                <p className="mt-4 text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="text-4xl font-black md:text-6xl">Services &amp; Pricing</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(s => (
              <div key={s.name} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="text-sm text-muted-foreground">{s.note}</p>
                <div className="mt-4 text-3xl font-black text-primary">{s.price}</div>
                {s.priceNote && <div className="text-sm text-muted-foreground">{s.priceNote}</div>}
                {s.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {s.bullets.map(b => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 shrink-0 text-primary" /> {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Additional */}
        <section className="border-y border-border bg-card px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-4xl font-black md:text-5xl">Additional Services</h2>
            <ul className="mt-10 divide-y divide-border text-lg">
              {ADDITIONAL.map(a => (
                <li key={a.name} className="flex items-center gap-3 py-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <div>{a.name}</div>
                    {a.note && <div className="text-sm text-muted-foreground">{a.note}</div>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Products */}
        <section className="relative text-white">
          <img src={PHOTOS.productsBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative mx-auto max-w-6xl px-6 py-24">
            <h2 className="text-center text-4xl font-black md:text-5xl">{PRODUCTS.title}</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCTS.items.map(p => (
                <div key={p.name} className="text-center">
                  <img src={p.img} alt={p.alt} className="mb-4 max-h-64 w-full object-contain" />
                  <h3 className="mb-2 font-semibold">{p.name}</h3>
                  <p className="text-sm text-white/90">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="mb-4 text-white/90">{PRODUCTS.footer}</p>
              <a href={BUSINESS.bookHref} className={`${BTN} inline-block px-8 py-4 text-lg`}>
                {PRODUCTS.cta}
              </a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-4xl font-black md:text-5xl">{PROCESS.title}</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PROCESS.items.map(p => (
              <div key={p.name} className="overflow-hidden rounded-2xl border border-border bg-card">
                <img src={p.img} alt={p.alt} className="h-72 w-full object-cover" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why */}
        <section className="bg-primary px-6 py-20 text-primary-foreground">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-4xl font-black md:text-5xl">{WHY.title}</h2>
            <p className="mt-8 text-xl italic leading-relaxed text-primary-foreground">{WHY.quote}</p>
          </div>
        </section>

        {/* About */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-4xl font-black text-primary md:text-5xl">{ABOUT.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{ABOUT.body}</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ABOUT.highlights.map(h => (
              <div key={h.title}>
                <h3 className="text-xl font-bold text-primary">{h.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="border-y border-border bg-card px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-4xl font-black md:text-5xl">{REVIEWS.title}</h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {REVIEWS.items.map(r => (
                <div key={r.name} className="rounded-2xl border border-border bg-card p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-bold">{r.name}</h3>
                    <Stars />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section className="mx-auto max-w-4xl px-6 py-24">
          <h2 className="text-center text-4xl font-black text-primary md:text-5xl">Visit Our Shop</h2>
          <img
            src={PHOTOS.banner}
            alt="Wasatch Custom Fitz Boot Fitting Logo"
            className="mx-auto mt-10 w-full max-w-md rounded-lg shadow-lg"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <MapPin className="h-5 w-5 text-primary" /> Location
              </h3>
              <p className="mt-3 font-medium">{BUSINESS.address[0]}</p>
              <p className="text-muted-foreground">{BUSINESS.address[1]}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={BUSINESS.googleMaps} className="rounded-full bg-muted px-4 py-2 text-xs hover:bg-muted">
                  Open in Google Maps
                </a>
                <a href={BUSINESS.appleMaps} className="rounded-full bg-muted px-4 py-2 text-xs hover:bg-muted">
                  Open in Apple Maps
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <Mail className="h-5 w-5 text-primary" /> Contact
              </h3>
              <a href={`mailto:${BUSINESS.email}`} className="mt-3 block font-medium text-primary">
                {BUSINESS.email}
              </a>
              <p className="mb-3 text-muted-foreground">Email for questions, or concerns</p>
              <a href={BUSINESS.phoneHref} className="block text-sm font-medium text-primary">
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-1 text-sm text-muted-foreground">Or call if preferred</p>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Clock className="h-5 w-5 text-primary" /> Winter Shop Hours
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">{BUSINESS.season}</p>
            <HoursList timeClass="text-muted-foreground" />
            <p className="mt-4 text-sm italic text-muted-foreground">{NOTICE.hoursNote}</p>
          </div>
          <div className="mt-10 text-center">
            <a href={BUSINESS.bookHref} className={`${BTN} inline-block px-10 py-4 text-lg`}>
              Book Your Appointment Online
            </a>
            <div className="mt-6 flex flex-col items-center gap-3 text-sm text-muted-foreground">
              <button
                type="button"
                className="flex cursor-pointer items-center gap-1 hover:text-foreground"
                onClick={() => ah.setOpen(true)}
              >
                <Info className="h-3 w-3" /> View After-Hours Appointments &amp; Waitlist Information
              </button>
              <PolicyDialog className="flex items-center gap-1 hover:text-foreground">
                <Info className="h-3 w-3" /> View Appointment, Cancellation &amp; Refund Policy
              </PolicyDialog>
            </div>
          </div>
        </section>

        <footer className="border-t border-border px-6 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
            <span className="flex items-center gap-2 font-semibold text-primary">
              <SnowmanLogo alt="" className="h-6 w-6" /> {BUSINESS.name}
            </span>
            <span className="text-sm text-muted-foreground">
              {BUSINESS.credit.text}{" "}
              <a href={BUSINESS.credit.href} className="text-primary hover:underline">
                {BUSINESS.credit.name}
              </a>
            </span>
          </div>
        </footer>
        <AfterHoursDialog open={ah.open} onOpenChange={ah.setOpen} />
      </div>
    </DesignShell>
  )
}
