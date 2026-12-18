import { Info, Mail, MessageSquare, Phone, Star } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { BUSINESS, HOURS, NOTICE } from "./designContent"

const ICONS = { mail: Mail, message: MessageSquare, phone: Phone }

export function Stars({ className = "h-4 w-4 fill-yellow-400 text-yellow-400" }: { className?: string }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={className} />
      ))}
    </div>
  )
}

export function HoursList({
  labelClass = "",
  timeClass = "",
  highlightToday = false,
}: {
  labelClass?: string
  timeClass?: string
  highlightToday?: boolean
}) {
  const today = new Date().getDay() // HOURS starts on Sunday, matching getDay()
  return (
    <div className="space-y-2">
      {HOURS.map((h, i) => {
        const isToday = highlightToday && i === today
        return (
          <div
            key={h.day}
            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 sm:gap-4 sm:px-3 ${isToday ? "bg-primary/10 font-semibold" : ""}`}
          >
            <span className={`w-24 shrink-0 font-medium sm:w-28 ${labelClass}`}>{h.day}:</span>
            <span className={`whitespace-nowrap ${timeClass}`}>{h.time}</span>
            {isToday && (
              <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                Today
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

const t = {
  box: "border-amber-200 bg-amber-100/50 dark:border-amber-800 dark:bg-amber-950/30",
  border: "border-amber-200 dark:border-amber-800",
  trigger: "text-amber-800 dark:text-amber-200",
  title: "text-amber-800 dark:text-amber-200",
  text: "text-amber-700 dark:text-amber-300",
  sub: "text-amber-600 dark:text-amber-400",
  card: "border-amber-200 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/40",
  link: "text-amber-800 dark:text-amber-200",
}

export function Notice({ onOpenAfterHours }: { onOpenAfterHours: () => void }) {
  return (
    <div className={`rounded-2xl border p-6 md:p-8 ${t.box}`}>
      <h2 className={`flex items-start gap-2 text-xl font-bold ${t.title}`}>
        <Info className="mt-0.5 h-5 w-5 shrink-0" /> {NOTICE.title}
      </h2>
      <p className={`mt-4 leading-relaxed ${t.text}`}>{NOTICE.intro}</p>
      <Accordion type="multiple" defaultValue={["communication"]} className="mt-4 w-full">
        <AccordionItem value="communication" className={t.border}>
          <AccordionTrigger className={`cursor-pointer text-base font-semibold hover:no-underline ${t.trigger}`}>
            Communication
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            {NOTICE.communication.map(c => {
              const Icon = ICONS[c.icon as keyof typeof ICONS]
              return (
                <div key={c.icon} className="flex items-start gap-3">
                  <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${t.sub}`} />
                  <p className={`leading-relaxed ${t.text}`}>{c.text}</p>
                </div>
              )
            })}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="scheduling" className={t.border}>
          <AccordionTrigger className={`cursor-pointer text-base font-semibold hover:no-underline ${t.trigger}`}>
            Scheduling Tips
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <p className={`leading-relaxed ${t.text}`}>{NOTICE.schedulingIntro}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {NOTICE.schedulingCards.map(c => (
                <div key={c.title} className={`rounded-lg border p-4 ${t.card}`}>
                  <p className="text-sm font-medium">{c.title}</p>
                  <p className={`mb-2 text-xs ${t.sub}`}>{c.time}</p>
                  <p className={`text-sm leading-relaxed ${t.text}`}>{c.body}</p>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="availability" className={t.border}>
          <AccordionTrigger className={`cursor-pointer text-base font-semibold hover:no-underline ${t.trigger}`}>
            Availability &amp; Waitlist
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <p className={`leading-relaxed ${t.text}`}>
              {NOTICE.availabilityBefore}
              <button
                type="button"
                className={`cursor-pointer font-medium underline ${t.link}`}
                onClick={onOpenAfterHours}
              >
                {NOTICE.availabilityLink}
              </button>
              {NOTICE.availabilityAfter}
            </p>
            {NOTICE.availabilityParas.map(p => (
              <p key={p} className={`leading-relaxed ${t.text}`}>
                {p}
              </p>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="hours" className={`${t.border} border-b-0`}>
          <AccordionTrigger className={`cursor-pointer text-base font-semibold hover:no-underline ${t.trigger}`}>
            Winter Shop Hours
          </AccordionTrigger>
          <AccordionContent>
            <p className={`mb-4 text-sm ${t.sub}`}>{BUSINESS.season}</p>
            <HoursList timeClass={t.text} />
            <p className={`mt-4 text-sm italic ${t.sub}`}>{NOTICE.hoursNote}</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className={`mt-4 rounded-lg border px-6 py-4 text-center italic ${t.card} ${t.text}`}>{NOTICE.thanks}</p>
    </div>
  )
}

export function AfterHoursDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto" onCloseAutoFocus={e => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-xl">After-Hours Appointments &amp; Waitlist</DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-6">
          <div>
            <h4 className="mb-3 text-lg font-semibold">Need to Get in Quicker or Different Time?</h4>
            <p className="leading-relaxed text-muted-foreground">
              I know schedules can be tricky, so I offer a limited number of after-hours appointments for an additional
              $50 out-of-hours fee. If you need a time outside my posted hours, just reach out — I'll do my best to
              accommodate when I can. These are available by request and based on availability, which is very limited.
            </p>
          </div>
          <div className="border-t pt-4">
            <h4 className="mb-3 text-lg font-semibold">Waitlist</h4>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              I do keep a waitlist for true last-minute openings — usually when someone has to cancel within 24 hours
              due to an emergency. These spots come up quickly, are often short notice, and rare.
            </p>
            <p className="mb-3 leading-relaxed text-muted-foreground">
              For the waitlist to work smoothly, I'll need a little information from you ahead of time:
            </p>
            <ul className="mb-4 ml-4 list-inside list-disc space-y-2 text-muted-foreground">
              <li>Your last-minute availability (days/times you can come on short notice)</li>
              <li>How long it takes you to get to the shop</li>
              <li>What service or work you need (so I know whether the opening is long enough)</li>
            </ul>
            <p className="mb-3 text-sm italic text-muted-foreground">
              Please note that if someone cancels in advance (within the allowed cancellation window), those spots
              usually get booked immediately through the system before I even see them — so the waitlist mainly applies
              to same-day or last-minute openings.
            </p>
            <p className="mb-3 leading-relaxed text-muted-foreground">
              If you'd like to be added to the waitlist, just reach out with the details above and I'll contact you if a
              matching spot opens up.
            </p>
            <p className="mb-2 text-sm italic text-muted-foreground">
              Please keep in mind that last-minute openings are limited and not guaranteed, but I'll reach out if
              something becomes available.
            </p>
            <p className="text-sm italic text-muted-foreground">
              Waitlist spots go to the first person who confirms they can make it.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function PolicyDialog({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={`cursor-pointer ${className ?? ""}`}>
          {children}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Appointment, Cancellation &amp; Refund Policy</DialogTitle>
        </DialogHeader>
        <div className="mt-4 space-y-4">
          <p className="text-muted-foreground">
            We're grateful you've chosen us for your boot fitting. Because we work by appointment only and stay fully
            booked during the winter season, your time is reserved just for you.
          </p>
          {[
            [
              "Cancellations & Reschedules",
              "We kindly ask for at least 24–48 hours' notice if you need to cancel or reschedule. You can cancel from your confirmation email and reschedule from the link provided.",
            ],
            [
              "No-Shows & Late Cancellations",
              "If you cancel with less than 24 hours' notice or don't show up, a $50 fee will be charged to the card on file. This ensures waitlisted clients have a fair chance to take the spot.",
            ],
            [
              "Refunds & Exchanges",
              "Because our services and products are customized for each skier, we don't offer refunds or exchanges. Please feel free to reach out if we need to find a fair and reasonable solution.",
            ],
            [
              "Life Happens",
              "We understand emergencies (and unexpected storms) happen. Please reach out, and we'll do what we can to accommodate.",
            ],
          ].map(([t, b]) => (
            <div key={t}>
              <p className="text-sm font-medium">{t}</p>
              <p className="text-sm text-muted-foreground">{b}</p>
            </div>
          ))}
          <div className="border-t pt-4 text-sm text-muted-foreground">
            This policy helps us respect your time, our time, and every skier waiting for a spot. Thank you for helping
            us keep things running smoothly!
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
