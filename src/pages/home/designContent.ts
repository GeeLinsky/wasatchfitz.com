import { IMAGE_URLS, LINKS, TELEPHONE } from "@/utils/constants"
import productsBgSrc from "@/assets/images/mountains-1.webp?w=1280&format=webp"
import productsBgSrcSet from "@/assets/images/mountains-1.webp?w=640;960;1280;1920&format=webp&as=srcset"

export const BUSINESS = {
  name: "Wasatch Custom Fitz",
  badge: "15 Years of Experience",
  tagline: "Expert Ski Boot Fitting in Salt Lake City",
  blurb:
    "Personalized, precision-driven bootfitting rooted in patience, inclusivity, and deep listening. Eliminate pain, improve performance, and ski with confidence.",
  address: ["357 E 3300 S #9", "South Salt Lake, UT 84115"],
  phoneDisplay: "(801) 683-9425",
  phoneHref: `tel:${TELEPHONE}`,
  email: "mandy@wasatchfitz.com",
  bookHref: LINKS.BOOK_APPOINTMENT,
  googleMaps: LINKS.GOOGLE_MAPS,
  appleMaps: LINKS.APPLE_MAPS,
  season: "October 1st - April 1st",
  credit: { text: "Website engineered by", name: "Garrett Polinsky", href: LINKS.GEE_LINSKY },
}

// The posted hours apply October 1st through April 1st (see BUSINESS.season). Months are 0-based: October is 9, April is 3.
export function isWinterSeason(date: Date = new Date()) {
  const month = date.getMonth()
  return month >= 9 || month <= 2 || (month === 3 && date.getDate() === 1)
}

// Fees. The new amounts start on FEE_CHANGE_DATE, so the page switches by itself and the "until then" wording
// disappears without anyone editing the site. Months are 0-based: January is 0.
export const FEE_CHANGE_DATE = new Date(2027, 0, 1)
export const CANCELLATION_FEE = { standard: 50, peak: 250 }
export const PEAK_SEASON = "December 1 through March 31"
export const AFTER_HOURS_FEE = 120

export function newFeesApply(date: Date = new Date()) {
  return date >= FEE_CHANGE_DATE
}

export const FEE_CHANGE_LABEL = FEE_CHANGE_DATE.toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
})

export const NOTICE = {
  title: "Shop Hours Communication & Booking",
  intro: "Thanks so much for visiting the website. I'm glad you're here!",
  introRules:
    "Please read the appointment descriptions carefully before booking. Selecting the correct appointment type ensures adequate time is reserved for your fitting needs. If you are unsure which appointment to select, please contact me before scheduling.",
  communication: [
    { icon: "mail", text: "Email is the most reliable way to reach me and is always the first place I respond." },
    {
      icon: "message",
      text: "Text messages are best for brief, time-sensitive matters only. If you are having issues with your boots, you do not need to text ahead to explain the problem — just schedule an appointment. Boot concerns need to be assessed in person, and appointment time is set aside specifically to address them.",
    },
    {
      icon: "phone",
      text: "Phone calls are not answered directly, so email is the most effective way to reach me for most questions. I will try my best to call back voicemails as time permits. (Time is extremely limited for phone calls)",
    },
  ],
  schedulingIntro: "The appointment types at a glance. The full descriptions are under How It Works.",
  schedulingCards: [
    {
      title: "Full Fit Session",
      time: "Multiple services",
      body: "A new fitting, or any time you need more than one service.",
    },
    {
      title: "Final Fit Session",
      time: "Fitting in progress",
      body: "Finishing a fitting you've already started this season.",
    },
    {
      title: "Custom Fit Session",
      time: "One primary service",
      body: "Heat molding or another single service that requires you to be present.",
    },
    {
      title: "Boot Work Drop-Off",
      time: "You don't need to be there",
      body: "Minor shell or liner work that does not require you to be present.",
    },
  ],
  availabilityBefore:
    "All scheduling availability is shown in the online booking calendar. If you don't see an opening, that means I'm fully booked — no hidden times, I promise 🙂 (For after-hours appointments and more waitlist details, see ",
  availabilityLink: "after-hours appointments & waitlist details",
  availabilityAfter: ".)",
  availabilityParas: [
    "If you're hoping to get in sooner, you can join the waitlist directly through the online booking link. Waitlisted clients are notified as appointments become available due to cancellations or schedule changes. Availability is first come, first served, and appointments must be booked directly through the online calendar, so if a time works for your schedule, be sure to grab it!",
    "Appointments cancelled with the required notice are released to the online calendar and are available for anyone to book.",
    "Please note that booking an appointment through the waitlist does not automatically cancel an existing appointment. If you accept an earlier appointment, it is your responsibility to cancel any appointment you no longer need so that the opening becomes available to someone else.",
  ],
  hoursNote: "Times are for appointments and boot pickups. All fittings and work are still by appointment.",
  thanks: "Thank you so much — I truly appreciate you being here and look forward to working with you.",
}

export const HOURS = [
  { day: "Sunday", time: "10 AM–6 PM" },
  { day: "Monday", time: "2 PM–7 PM" },
  { day: "Tuesday", time: "Closed" },
  { day: "Wednesday", time: "2 PM–7 PM" },
  { day: "Thursday", time: "2 PM–7 PM" },
  { day: "Friday", time: "9 AM–6 PM" },
  { day: "Saturday", time: "9 AM–6 PM" },
]

export const MISSION =
  "At Wasatch Custom Fitz, I am dedicated to delivering a personalized, precision-driven bootfitting experience rooted in patience, inclusivity, and deep listening. I'm backed by apprenticeship, classroom learning, and 15 years of hands-on experience. Every customer is met with care and expertise as we work together to understand and alleviate pain points—creating solutions that bring comfort, confidence, and performance to every step on the mountain."

export const HOW_INTRO =
  "The right fit changes everything. That's why I don't sell ski boots — I want the freedom to recommend what's truly right for you, without bias or sales pressure. My only goal is to get you skiing, running, or adventuring in comfort and confidence."

export const STEPS = [
  {
    title: "Full Fit Session",
    tag: "The foundation for a complete custom fit",
    body: [
      "This is where we start for a new boot fitting or when multiple fitting services are needed. Whether we're starting with footbeds, liner work, shell adjustments, or a combination of services, this session allows the time needed to evaluate your fit, take measurements, and begin custom work.",
      "We'll schedule a Final Fit Session to complete the process, refine adjustments, and make sure everything feels right before you're out the door.",
    ],
  },
  {
    title: "Final Fit Session",
    tag: "Picking up where we left off",
    body: [
      "Your Final Fit Session is the next step in completing your current boot fitting. Whether we're finishing custom work, heat molding liners, or making final adjustments, this session gives us time to fine-tune everything and get your setup ready for the mountain.",
      "This appointment is for customers with an active fitting already in progress during the current ski season.",
    ],
  },
  {
    title: "Custom Fit Session",
    tag: "For a single service that requires your presence",
    body: [
      "Need a custom liner, a heat mold, a custom footbed, or another individual fitting service? A Custom Fit Session provides dedicated time together to complete a specific service or adjustment. This appointment is intended for one primary service, not multiple fitting projects.",
      "If you need multiple services, such as custom footbeds and liner work, please schedule a Full Fit Session instead.",
    ],
  },
  {
    title: "Boot Work Drop-Off",
    tag: "For stretches, grinds, and other boot adjustments",
    body: [
      "This appointment is for work that can be completed without you being present. Drop off your boots for shell stretches, grinds, volume foam additions, and other requested boot modifications. I'll work through drop-offs in order of arrival, and most are ready by the next day.",
    ],
  },
]

export const STEPS_NOTE =
  "Not sure which appointment to choose? Please select the option that best describes the work you need. If you need multiple services, a Full Fit Session is the appropriate choice."

export const SERVICES = [
  {
    name: "Boot Fit Analysis",
    note: "New Boot Recommendation or Existing Boot Refit",
    price: "$180",
    body: [
      "A comprehensive assessment of your feet, biomechanics, and boot fit needs. Whether you're selecting a new boot, evaluating a recently purchased boot, or working to improve an existing setup, the goal is to develop a personalized fitting strategy.",
      "Boot Fit Analysis may be scheduled as part of either a Full Fit or Custom Fit appointment.",
      "If you're beginning the fitting process, particularly if custom footbeds are part of the plan, I recommend scheduling a Full Fit. This allows time for the initial assessment and footbed process, helping prepare for a potentially shorter final fitting appointment.",
    ],
    bullets: [],
  },
  {
    name: "Boot Modifications",
    note: "Stretches, Punches & Grinding",
    price: "$65",
    priceNote: "per area or $225 for boot pair package",
    bullets: ["Targeted pressure relief", "Custom shell modifications", "Professional precision work"],
  },
  {
    name: "Liner & Shell Molding",
    note: "Heat Molding & Custom Fitting",
    price: "$85",
    priceNote: "per service · included with a new liner purchase",
    bullets: ["Professional heat molding", "Custom fit optimization", "Comfort enhancement"],
  },
  {
    name: "Footbeds",
    note: "Sidas Custom-Molded Footbeds",
    price: "$250",
    body: [
      "Custom-molded footbeds designed to provide individualized arch support, improve foot alignment, and create a more stable foundation.",
      "Footbeds are typically initiated during a Full Fit Session, but may also be required as part of a Custom Fit appointment, depending on the appointment needs.",
      "Interested in custom footbeds for running, biking, or other activities? Please reach out for service details and pricing.",
    ],
    bullets: [],
  },
  {
    name: "Boot Sole Modifications",
    note: "Sole Replacement, Routing & Planing",
    price: "$180–$250",
    priceNote: "depends on the modification and work required",
    body: ["Specialized boot sole work, including replacement sole installation, precision routing, and planing."],
    bullets: [
      "Replacement sole installation on compatible boots",
      "Sole resurfacing and flattening for proper lifter installation",
      "Precision planing for select canting applications",
    ],
  },
  {
    name: "General Shop Labor",
    note: "Miscellaneous Repairs, Adjustments & Installations",
    price: "$90",
    priceNote: "per hour",
    body: [
      "For specialized work and miscellaneous modifications like volume foam, volume reduction, repairs, and installations not covered under the individual services listed.",
      "Labor is billed according to the time and work required. Pricing for specialized or more involved projects will be discussed before work begins.",
    ],
    bullets: ["Buckle replacements: $35–$75", "Booster strap install: $25", "Heating system install: $25"],
  },
]

export const ADDITIONAL = [
  { name: "Snowboarding Boots" },
  { name: "Hockey Skates", note: "Stretches and insoles" },
  { name: "Running, Hiking, or Everyday Shoes" },
  { name: "Bike Insoles" },
  { name: "Golf Shoes" },
]

export const PRODUCTS = {
  title: "Premium Name Brand Products",
  items: [
    {
      name: "Sidas Footbeds",
      img: IMAGE_URLS.FOOTBED,
      alt: "Sidas Footbed - Custom orthotic insoles for ski boots",
      body: "Professional-grade custom footbeds designed to provide superior arch support and alignment",
    },
    {
      name: "Intuition Liners",
      img: IMAGE_URLS.INTUITION,
      alt: "Intuition Liners - Premium ski boot liners",
      body: "Premium boot liners that mold to your foot shape when heated for exceptional comfort",
    },
    {
      name: "ZipFit Liners",
      img: IMAGE_URLS.ZIPFIT,
      alt: "ZipFit Liners - Cork-filled moldable ski boot liners",
      body: "Revolutionary cork-filled liners that compress and conform to create a truly custom fit",
    },
    {
      name: "Booster Strap",
      img: IMAGE_URLS.BOOSTER_STRAP,
      alt: "Booster Strap - Power strap for ski boots",
      body: "Aftermarket power strap that improves heel hold and power transmission for better control",
    },
  ],
  footer: "All products are professionally installed and fitted to ensure optimal performance",
  cta: "Schedule Your Consultation",
}

export const PROCESS = {
  title: "Professional Boot Fitting Process",
  items: [
    {
      name: "Precision Measurement",
      img: IMAGE_URLS.FOOT_MEASUREMENT,
      alt: "Professional foot measurement using precision tools",
      body: "Using professional-grade tools to ensure accurate foot measurements and proper boot sizing",
    },
    {
      name: "Custom Craftsmanship",
      img: IMAGE_URLS.MANDY_BOOT,
      alt: "Custom fitted ski boot showing professional craftsmanship",
      body: "Professional modifications and adjustments tailored to your unique foot shape and skiing style",
    },
    {
      name: "Expert Fitting",
      img: IMAGE_URLS.BOOT_FITTING_PROCESS,
      alt: "Ski boot fitting process with professional equipment",
      body: "Hands-on boot fitting with attention to detail and personalized adjustments for optimal comfort",
    },
  ],
}

export const WHY = {
  title: "Why Choose Wasatch Custom Fitz",
  quote:
    "\"I know that some customers come in feeling like they've been dismissed or talked over in the past—like they haven't been given the full picture because someone assumed they wouldn't understand. That doesn't sit right with me. I believe everyone deserves clear, respectful communication, no matter their experience level. My goal is to create a space where questions are always welcome, curiosity is encouraged, and you leave not just with a better fit, but with a better understanding of your gear.\"",
}

export const ABOUT = {
  title: "About the Fitter",
  body: "Bootfitting is part science, part art—and a little bit therapy. Every fit is a collaboration: I listen deeply, analyze each detail, and craft solutions that not only remove discomfort but also unlock confidence and performance. My goal? To help you forget about your feet so you can focus on the adventure ahead.",
  highlights: [
    { title: "15 Years Experience", body: "Backed by apprenticeship and classroom learning" },
    { title: "Precision-Driven", body: "Millimeter-perfect adjustments for optimal fit" },
    { title: "Local Expertise", body: "Understanding Utah's unique skiing conditions" },
  ],
}

export const REVIEWS = {
  title: "What Our Customers Say",
  items: [
    {
      name: "Paulina",
      text: '"My first time working with a bootfitter and I\'m so glad I chose to work with Mandy!! She made the process super chill and pleasant, yet you can tell she is a DIALED master of her craft. I came in with boot pain from boots that were breaking down and slightly too big for me. I sent it and chose to downsize my new pair and brought those in with me. She can immediately tell what the fit is like and what needs to happen, thanks to her talent and many years of experience! (15+!!) I have very high arches and collapsing feet, and a fun little pinky bunion. I pinpointed where it hurt and she punched it out with expertise. Viola! Not only do they feel great, but I can already tell these will level up my skiing! So much more control! Aw yeah! Thank you so much Mandy, you are a rockstar!"',
    },
    {
      name: "Mike",
      text: "\"Mandy is the best! She knows more about ski boots and feet than anyone on earth, I think. If you ski more than a few days a season and need new boots you should absolutely get a professional fitting done, and I can't recommend Mandy enough. It is so worth it, you can't put a price on a custom fit when you're wearing a piece of equipment that isn't designed for comfort. A custom fit will make all the difference! Mandy's process is so thorough and she will get you into a boot that works for you.\"",
    },
    {
      name: "Robert",
      text: "\"Wow. I will lead with this: I've been skiing on custom fitted boots for 15 years and never met anyone as good as Mandy. If you have an issue, a question, a problem, or you just want the absolute best fitting boots, go see Mandy. Wait if you have to (she gets busy) but just GO. Other fitters may be intelligent and skilled, but no one cares as much about getting you skiing on equipment that works. She doesn't sell boots, so her sole purpose is to help fix what you have, or help you get into the right ones, then do the work to perfect them. Despite seeing other well known fitters around the Wasatch area I have skied in compromised boots for years. Now I'm sure it was a combination of the fact that most shops will sell you what they have, whether it's correct or not. And, they're only going to work so hard to get them right. Mandy spent SIX HOURS on my boots today, and they fit like they were poured around my feet. She never got frustrated, always encouraged me to be patient, and she nailed them. I can't wait to take them out.\"",
    },
  ],
}

export const PHOTOS = {
  // Responsive versions so phones download a smaller photo
  // The hero lives in public/hero with fixed names so index.html can preload it. Keep the two lists in step.
  hero: {
    src: "/hero/hero-1280.webp",
    srcSet:
      "/hero/hero-640.webp 640w, /hero/hero-960.webp 960w, /hero/hero-1280.webp 1280w, /hero/hero-1920.webp 1920w",
  },
  productsBg: { src: productsBgSrc, srcSet: productsBgSrcSet },
  banner: IMAGE_URLS.WASATCH_BANNER_LOGO,
}
