import SnowmanLogo from "@/components/snowman/SnowmanLogo"
import ThemeToggle from "@/components/theme/ThemeToggle"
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

const EYEBROW = "font-sans text-xs uppercase tracking-[0.3em] text-primary"
const BTN =
  "inline-block bg-primary px-8 py-4 font-sans text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary/90"

export default function EditorialDesign() {
  const ah = useAfterHours()
  return (
    <DesignShell slug="editorial">
      <div className="bg-background font-serif text-foreground">
        <header className="sticky top-9 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
            <span className="flex min-w-0 items-center gap-3 whitespace-nowrap text-lg tracking-wide sm:text-xl">
              <SnowmanLogo alt="Snowman logo" className="h-9 w-9 shrink-0" />
              <span className="truncate">{BUSINESS.name}</span>
            </span>
            <span className="flex items-center gap-4 [&_button]:cursor-pointer">
              <ThemeToggle />
              <a
                href={BUSINESS.bookHref}
                className="hidden border-b border-foreground pb-0.5 font-sans text-sm uppercase tracking-widest hover:text-primary sm:block"
              >
                Book Appointment
              </a>
            </span>
          </div>
        </header>

        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className={EYEBROW}>{BUSINESS.badge}</p>
            <h1 className="mt-6 text-5xl leading-[1.1] md:text-6xl">{BUSINESS.tagline}</h1>
            <p className="mt-6 max-w-md font-sans text-lg leading-relaxed text-muted-foreground">{BUSINESS.blurb}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href={BUSINESS.bookHref} className={BTN}>
                Schedule Your Fitting
              </a>
              <a href={BUSINESS.phoneHref} className="font-sans underline">
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
          <img src={PHOTOS.hero} alt="" className="aspect-[4/5] w-full object-cover" />
        </section>

        {/* Notice */}
        <section className="mx-auto max-w-4xl px-6 py-10 font-sans">
          <Notice onOpenAfterHours={() => ah.setOpen(true)} />
        </section>

        {/* Mission */}
        <section className="border-y border-border py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className={EYEBROW}>Our Mission</p>
            <p className="mt-6 text-2xl leading-relaxed md:text-3xl">{MISSION}</p>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-4xl px-6 py-24">
          <h2 className="text-4xl md:text-5xl">How It Works</h2>
          <p className="mt-6 font-sans text-lg leading-relaxed text-muted-foreground">{HOW_INTRO}</p>
          <ol className="mt-10 space-y-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-6">
                <span className="text-4xl italic text-primary">{i + 1}.</span>
                <div>
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="font-sans text-sm italic text-muted-foreground">{s.tag}</p>
                  <p className="mt-2 font-sans text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Services */}
        <section className="bg-card py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-center text-4xl md:text-5xl">Services &amp; Pricing</h2>
            <dl className="mt-12">
              {SERVICES.map(s => (
                <div key={s.name} className="border-b border-dotted border-border py-6">
                  <div className="flex items-baseline gap-3">
                    <dt className="text-2xl">{s.name}</dt>
                    <dd className="ml-auto text-2xl text-primary">{s.price}</dd>
                  </div>
                  <p className="font-sans text-sm text-muted-foreground">
                    {s.note}
                    {s.priceNote && <> · {s.priceNote}</>}
                  </p>
                  {s.bullets.length > 0 && (
                    <ul className="mt-2 list-inside list-disc font-sans text-sm text-muted-foreground">
                      {s.bullets.map(b => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Additional */}
        <section className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-center text-4xl md:text-5xl">Additional Services</h2>
          <ul className="mt-10 divide-y divide-border border-y border-border text-xl">
            {ADDITIONAL.map(a => (
              <li key={a.name} className="py-4">
                {a.name}
                {a.note && <span className="ml-3 font-sans text-sm italic text-muted-foreground">{a.note}</span>}
              </li>
            ))}
          </ul>
        </section>

        {/* Products */}
        <section className="relative bg-black py-24 text-white">
          <img src={PHOTOS.productsBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative mx-auto max-w-6xl px-6">
            <h2 className="text-center text-4xl md:text-5xl">{PRODUCTS.title}</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCTS.items.map(p => (
                <div key={p.name} className="text-center">
                  <img src={p.img} alt={p.alt} className="mb-4 max-h-64 w-full object-contain" />
                  <h3 className="mb-2 text-xl">{p.name}</h3>
                  <p className="font-sans text-sm text-white/80">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="mb-6 font-sans text-white/80">{PRODUCTS.footer}</p>
              <a
                href={BUSINESS.bookHref}
                className="inline-block bg-primary px-8 py-4 font-sans text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
              >
                {PRODUCTS.cta}
              </a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-center text-4xl md:text-5xl">{PROCESS.title}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {PROCESS.items.map(p => (
              <figure key={p.name}>
                <img src={p.img} alt={p.alt} className="aspect-[3/4] w-full object-cover" />
                <figcaption className="mt-4">
                  <h3 className="text-2xl">{p.name}</h3>
                  <p className="mt-1 font-sans text-sm text-muted-foreground">{p.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Why */}
        <section className="border-y border-border px-6 py-24 text-center">
          <p className={EYEBROW}>{WHY.title}</p>
          <p className="mx-auto mt-6 max-w-3xl text-2xl italic leading-snug md:text-3xl">{WHY.quote}</p>
        </section>

        {/* About */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl">{ABOUT.title}</h2>
          <p className="mt-6 font-sans text-lg leading-relaxed text-muted-foreground">{ABOUT.body}</p>
          <div className="mt-12 grid gap-10 text-left md:grid-cols-3">
            {ABOUT.highlights.map(h => (
              <div key={h.title} className="border-t-2 border-foreground pt-4">
                <h3 className="text-2xl">{h.title}</h3>
                <p className="mt-2 font-sans text-muted-foreground">{h.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-card py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-4xl md:text-5xl">{REVIEWS.title}</h2>
            <div className="mt-12 grid gap-10 lg:grid-cols-3">
              {REVIEWS.items.map(r => (
                <blockquote key={r.name} className="border-l-2 border-primary pl-6">
                  <Stars />
                  <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  <footer className="mt-4 text-lg">— {r.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section className="bg-[var(--dark-blue)] py-20 text-white">
          <div className="mx-auto max-w-5xl px-6 font-sans">
            <h2 className="text-center font-serif text-4xl text-white md:text-5xl">Visit Our Shop</h2>
            <img
              src={PHOTOS.banner}
              alt="Wasatch Custom Fitz Boot Fitting Logo"
              className="mx-auto mt-10 w-full max-w-md rounded-lg shadow-lg"
            />
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div>
                <h3 className="font-serif text-2xl text-white">Location</h3>
                <p className="mt-3 font-medium">{BUSINESS.address[0]}</p>
                <p>{BUSINESS.address[1]}</p>
                <p className="mt-3 text-sm">
                  <a href={BUSINESS.googleMaps} className="underline">
                    Open in Google Maps
                  </a>
                  {" · "}
                  <a href={BUSINESS.appleMaps} className="underline">
                    Open in Apple Maps
                  </a>
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white">Contact</h3>
                <a href={`mailto:${BUSINESS.email}`} className="mt-3 block underline">
                  {BUSINESS.email}
                </a>
                <p className="text-sm text-white/60">Email for questions, or concerns</p>
                <a href={BUSINESS.phoneHref} className="mt-3 block underline">
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="text-sm text-white/60">Or call if preferred</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white">Winter Shop Hours</h3>
                <p className="mb-3 mt-1 text-sm text-white/60">{BUSINESS.season}</p>
                <HoursList timeClass="text-white/80" />
                <p className="mt-3 text-sm italic text-white/60">{NOTICE.hoursNote}</p>
              </div>
            </div>
            <div className="mt-12 text-center">
              <a
                href={BUSINESS.bookHref}
                className="inline-block bg-primary px-8 py-4 text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
              >
                Book Your Appointment Online
              </a>
              <div className="mt-6 flex flex-col items-center gap-2 text-sm text-white/80">
                <button type="button" className="cursor-pointer underline" onClick={() => ah.setOpen(true)}>
                  View After-Hours Appointments &amp; Waitlist Information
                </button>
                <PolicyDialog className="underline">View Appointment, Cancellation &amp; Refund Policy</PolicyDialog>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-[var(--dark-blue)] px-6 py-8 font-sans text-sm text-white/70">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
            <span className="flex items-center gap-2 text-white">
              <SnowmanLogo surface="dark" alt="" className="h-6 w-6" /> {BUSINESS.name}
            </span>
            <span>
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
