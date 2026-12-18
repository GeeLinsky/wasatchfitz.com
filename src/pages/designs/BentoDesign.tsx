import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import ThemeToggle from "@/components/theme/ThemeToggle"
import { ArrowUpRight, CheckCircle, Clock, Mail, MapPin, Phone } from "lucide-react"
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

const tile = "rounded-3xl border border-border bg-card p-6"

export default function BentoDesign() {
  const ah = useAfterHours()
  return (
    <DesignShell slug="bento">
      <div className="min-h-screen bg-background p-4 font-sans text-foreground md:p-8">
        <header className="sticky top-12 z-50 mx-auto mb-4 flex max-w-6xl items-center justify-between rounded-2xl border border-border bg-card/85 px-4 py-2 backdrop-blur-sm">
          <span className="flex items-center gap-2">
            <SnowmanLogo alt="Snowman logo" className="h-8 w-8" />
            <span className="truncate whitespace-nowrap font-semibold">{BUSINESS.name}</span>
          </span>
          <span className="flex items-center gap-2 [&_button]:cursor-pointer">
            <ThemeToggle />
            <a
              href={BUSINESS.bookHref}
              className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:block"
            >
              Book Appointment
            </a>
          </span>
        </header>
        <div className="mx-auto grid max-w-6xl auto-rows-min gap-4 md:grid-cols-6">
          {/* Hero */}
          <div className="relative min-h-[26rem] overflow-hidden rounded-3xl text-white md:col-span-4 md:row-span-2">
            <img src={PHOTOS.hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative flex h-full min-h-[26rem] flex-col justify-between p-8">
              <div className="flex items-center">
                <span className="rounded-full bg-[var(--dark-blue)] px-3 py-1 text-xs font-semibold text-white">
                  {BUSINESS.badge}
                </span>
              </div>
              <div>
                <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{BUSINESS.tagline}</h1>
                <p className="mt-3 max-w-lg text-white/80">{BUSINESS.blurb}</p>
              </div>
            </div>
          </div>
          <a
            href={BUSINESS.bookHref}
            className="group flex min-h-40 cursor-pointer flex-col justify-between rounded-3xl bg-primary p-6 text-primary-foreground md:col-span-2"
          >
            <span className="text-sm font-semibold uppercase tracking-wider">Book Appointment</span>
            <ArrowUpRight className="h-8 w-8 self-end transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            <span className="text-3xl font-extrabold leading-tight">Schedule Your Fitting</span>
          </a>
          <div className={`${tile} md:col-span-2`}>
            <Phone className="h-5 w-5 text-secondary" />
            <a href={BUSINESS.phoneHref} className="mt-3 block text-2xl font-bold">
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">Or call if preferred</p>
          </div>

          {/* Notice */}
          <div className="md:col-span-6">
            <Notice onOpenAfterHours={() => ah.setOpen(true)} />
          </div>

          {/* Mission + How it works intro */}
          <div className={`${tile} md:col-span-3`}>
            <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{MISSION}</p>
          </div>
          <div className={`${tile} md:col-span-3`}>
            <h2 className="text-2xl font-bold text-secondary">How It Works</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{HOW_INTRO}</p>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.title} className={`${tile} md:col-span-2`}>
              <span className="text-xs font-semibold uppercase tracking-widest text-secondary">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.tag}</p>
              <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}

          {/* Services */}
          <h2 className="mt-4 text-2xl font-bold md:col-span-6">Services &amp; Pricing</h2>
          {SERVICES.map(s => (
            <div key={s.name} className={`${tile} md:col-span-2`}>
              <h3 className="text-lg font-bold">{s.name}</h3>
              <p className="text-sm text-muted-foreground">{s.note}</p>
              <div className="mt-3 text-2xl font-bold text-primary">{s.price}</div>
              {s.priceNote && <div className="text-xs text-muted-foreground">{s.priceNote}</div>}
              {s.bullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {s.bullets.map(b => (
                    <li key={b} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-secondary" /> {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className={`${tile} md:col-span-6`}>
            <h2 className="text-xl font-bold">Additional Services</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ADDITIONAL.map(a => (
                <li key={a.name} className="rounded-2xl bg-muted px-4 py-3 text-sm">
                  <div className="font-semibold">{a.name}</div>
                  {a.note && <div className="text-xs text-muted-foreground">{a.note}</div>}
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="relative overflow-hidden rounded-3xl text-white md:col-span-6">
            <img src={PHOTOS.productsBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/65" />
            <div className="relative p-8">
              <h2 className="text-center text-2xl font-bold">{PRODUCTS.title}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PRODUCTS.items.map(p => (
                  <div key={p.name} className="text-center">
                    <img src={p.img} alt={p.alt} className="mb-3 max-h-56 w-full object-contain" />
                    <h3 className="mb-1 font-semibold">{p.name}</h3>
                    <p className="text-sm text-white/90">{p.body}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="mb-4 text-white/90">{PRODUCTS.footer}</p>
                <a
                  href={BUSINESS.bookHref}
                  className="inline-block rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground"
                >
                  {PRODUCTS.cta}
                </a>
              </div>
            </div>
          </div>

          {/* Process */}
          <h2 className="mt-4 text-2xl font-bold md:col-span-6">{PROCESS.title}</h2>
          {PROCESS.items.map(p => (
            <div key={p.name} className="overflow-hidden rounded-3xl border border-border bg-card md:col-span-2">
              <img src={p.img} alt={p.alt} className="h-64 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
              </div>
            </div>
          ))}

          {/* Why */}
          <div className="rounded-3xl bg-secondary p-8 text-secondary-foreground md:col-span-6">
            <h2 className="text-2xl font-extrabold">{WHY.title}</h2>
            <p className="mt-3 text-lg font-medium italic leading-snug">{WHY.quote}</p>
          </div>

          {/* About */}
          <div className={`${tile} md:col-span-6`}>
            <h2 className="text-2xl font-bold text-primary">{ABOUT.title}</h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">{ABOUT.body}</p>
          </div>
          {ABOUT.highlights.map(h => (
            <div key={h.title} className={`${tile} md:col-span-2`}>
              <h3 className="text-lg font-bold text-primary">{h.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
            </div>
          ))}

          {/* Reviews */}
          <h2 className="mt-4 text-2xl font-bold md:col-span-6">{REVIEWS.title}</h2>
          {REVIEWS.items.map(r => (
            <div key={r.name} className={`${tile} md:col-span-2`}>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-bold">{r.name}</h3>
                <Stars />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          ))}

          {/* Visit */}
          <h2 className="mt-4 text-2xl font-bold md:col-span-6">Visit Our Shop</h2>
          <div className="flex items-center justify-center rounded-3xl bg-card p-6 md:col-span-6">
            <img
              src={PHOTOS.banner}
              alt="Wasatch Custom Fitz Boot Fitting Logo"
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>
          <div className={`${tile} md:col-span-2`}>
            <MapPin className="h-5 w-5 text-secondary" />
            <h3 className="mt-2 font-bold">Location</h3>
            <p className="mt-2 font-semibold">{BUSINESS.address[0]}</p>
            <p className="text-muted-foreground">{BUSINESS.address[1]}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={BUSINESS.googleMaps} className="rounded-full bg-muted px-3 py-1.5 text-xs">
                Open in Google Maps
              </a>
              <a href={BUSINESS.appleMaps} className="rounded-full bg-muted px-3 py-1.5 text-xs">
                Open in Apple Maps
              </a>
            </div>
          </div>
          <div className={`${tile} md:col-span-2`}>
            <Mail className="h-5 w-5 text-secondary" />
            <h3 className="mt-2 font-bold">Contact</h3>
            <a href={`mailto:${BUSINESS.email}`} className="mt-2 block font-semibold text-primary">
              {BUSINESS.email}
            </a>
            <p className="text-sm text-muted-foreground">Email for questions, or concerns</p>
            <a href={BUSINESS.phoneHref} className="mt-3 block text-sm font-semibold text-primary">
              {BUSINESS.phoneDisplay}
            </a>
            <p className="text-sm text-muted-foreground">Or call if preferred</p>
          </div>
          <div className={`${tile} md:col-span-2`}>
            <Clock className="h-5 w-5 text-secondary" />
            <h3 className="mt-2 font-bold">Winter Shop Hours</h3>
            <p className="mb-3 text-sm text-muted-foreground">{BUSINESS.season}</p>
            <HoursList labelClass="text-sm" timeClass="text-sm text-muted-foreground" />
            <p className="mt-3 text-xs italic text-muted-foreground">{NOTICE.hoursNote}</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 text-center md:col-span-6">
            <a
              href={BUSINESS.bookHref}
              className="inline-block rounded-full bg-primary px-10 py-4 text-lg font-bold text-primary-foreground"
            >
              Book Your Appointment Online
            </a>
            <div className="mt-5 flex flex-col items-center gap-2 text-sm text-muted-foreground">
              <button type="button" className="cursor-pointer underline" onClick={() => ah.setOpen(true)}>
                View After-Hours Appointments &amp; Waitlist Information
              </button>
              <PolicyDialog className="underline">View Appointment, Cancellation &amp; Refund Policy</PolicyDialog>
            </div>
          </div>

          <footer className="flex flex-col items-center justify-between gap-3 px-2 py-4 text-sm text-muted-foreground md:col-span-6 md:flex-row">
            <span className="flex items-center gap-2 font-semibold text-primary">
              <SnowmanLogo alt="" className="h-6 w-6" /> {BUSINESS.name}
            </span>
            <span>
              {BUSINESS.credit.text}{" "}
              <a href={BUSINESS.credit.href} className="text-primary hover:underline">
                {BUSINESS.credit.name}
              </a>
            </span>
          </footer>
        </div>
        <AfterHoursDialog open={ah.open} onOpenChange={ah.setOpen} />
      </div>
    </DesignShell>
  )
}
