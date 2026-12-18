import { IMAGE_URLS, LINKS, TELEPHONE } from "@/utils/constants"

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

export const NOTICE = {
  title: "Shop Hours Communication & Booking",
  intro:
    "Thanks so much for visiting the website — I'm glad you're here! There is some helpful information on this page. You don't have to read all of it carefully, but please pay close attention to areas that are relevant to your visit.",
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
  schedulingIntro:
    "When scheduling, please read the appointment descriptions carefully so we choose the correct amount of time for the work being done. For example:",
  schedulingCards: [
    {
      title: "Boot Work Drop-Off",
      time: "15 minutes",
      body: "Minor shell or liner work that does not require you to be present.",
    },
    {
      title: "Custom Appointment",
      time: "Extended timeframe",
      body: "Heat molding and services requiring you to be present.",
    },
  ],
  availabilityBefore:
    "All scheduling availability is shown in the online booking calendar. If you don't see an opening, that means I'm fully booked — no hidden times, I promise 🙂. (Otherwise, see ",
  availabilityLink: "overtime hours & waitlist details",
  availabilityAfter: ")",
  availabilityParas: [
    "A waitlist is available for last-minute emergency cancellations only. When an unexpected opening occurs on short notice, waitlist clients may be contacted. Otherwise, newly available appointments are booked directly through the online calendar.",
    "Appointments cancelled with proper notice are released to the online calendar and are available to anyone who books them. These openings are not individually monitored or held.",
  ],
  hoursNote: "Times are for appointments and boot pickups. All fittings and work is still by appointment.",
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
  "At Wasatch Custom Fitz, I am dedicated to delivering a personalized, precision-driven bootfitting experience rooted in patience, inclusivity, and deep listening. Backed by apprenticeship, classroom learning, and 15 years of hands-on experience. Every customer is met with care and expertise as we work together to understand and alleviate pain points—creating solutions that bring comfort, confidence, and performance to every step on the mountain."

export const HOW_INTRO =
  "The right fit changes everything. That's why I don't sell ski boots — I want the freedom to recommend what's truly right for you, without bias or sales pressure. My only goal is to get you skiing, running, or adventuring in comfort and confidence."

export const STEPS = [
  {
    title: "Full Fit Session",
    tag: "Where we start - the foundation",
    body: "Think of it as the foundation: I'll evaluate your fit, take notes, and often begin custom work like footbeds during this first step. The second step is your Final Fit Session, where we refine, mold, and make sure your setup feels right before you're out the door.",
  },
  {
    title: "Boot Work Drop-Off",
    tag: "Need something quick?",
    body: "A Boot Work Drop-Off lets you leave your boots with me for adjustments, and I'll have them ready in order of arrival — usually by the next day.",
  },
  {
    title: "Custom Fit Session",
    tag: "When your needs fall somewhere in between",
    body: "A Custom Fit Session gives us time together to handle liner molding, footbeds, or detailed adjustments on the spot. It's hands-on, collaborative, and built around you.",
  },
]

export const SERVICES = [
  {
    name: "Boot Fit Analysis",
    note: "New Boot Recommendation or Old Boot Refit",
    price: "$180",
    bullets: ["In-depth foot assessment", "Biomechanics evaluation", "Personalized fit strategy"],
  },
  {
    name: "Boot Modifications",
    note: "Stretches, Punches & Grinding",
    price: "$65",
    priceNote: "per area or $225 for boot pair package",
    bullets: ["Targeted pressure relief", "Custom shell modifications", "Professional precision work"],
  },
  {
    name: "Liner Services",
    note: "Heat Molding & Custom Fitting",
    price: "$85",
    priceNote: "included with new liner purchase",
    bullets: ["Professional heat molding", "Custom fit optimization", "Comfort enhancement"],
  },
  { name: "Shell Molding", note: "Custom Shell Modifications", price: "$85", priceNote: "per service", bullets: [] },
  {
    name: "Hardware Services",
    note: "Buckles, Straps & Systems",
    price: "Various Pricing",
    bullets: ["Buckle Replacements: $35-$75", "Booster Strap Install: $25", "Heating System Install: $25"],
  },
  {
    name: "Volume Reduction",
    note: "Foam Padding Solutions",
    price: "$20-$100",
    priceNote: "based on complexity",
    bullets: [],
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
  hero: IMAGE_URLS.MOUNTAINS_2,
  productsBg: IMAGE_URLS.MOUNTAINS_1,
  banner: IMAGE_URLS.WASATCH_BANNER_LOGO,
}

export const DESIGNS = [
  {
    slug: "summit",
    name: "Summit",
    pitch:
      "Bold and cinematic. Full-bleed mountain photography, big type, and a booking button that is always in reach.",
    best: "Best for first impressions and drawing in skiers who browse on their phones.",
  },
  {
    slug: "editorial",
    name: "Editorial",
    pitch: "Calm, minimal, magazine-style. Lots of white space, serif headlines, and the fitter's story up front.",
    best: "Best for building trust and a premium, personal feel.",
  },
  {
    slug: "bento",
    name: "Trailhead",
    pitch: "Everything at a glance. A modular grid of tiles for services, pricing, process, and visit info.",
    best: "Best for returning customers who just want prices, hours, and the booking link.",
  },
]
