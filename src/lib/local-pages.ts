import type { Faq } from "@/components/sections/FaqSection";
import { getService, type ServiceContent } from "@/lib/services-content";
import { SITE } from "@/lib/site";

/**
 * Town location pages — ONE rich, genuinely-local page per town. Each leads with
 * the two highest-intent services (landlord CP12 + boiler servicing) as full
 * sections, then links the rest of JDH's services. Burgess Hill is intentionally
 * excluded: the homepage and the /services hubs already own it.
 *
 * The whole point (see seo/location-pages-strategy.md §C) is to NOT be a templated
 * doorway page. Every town carries a unique answer-first intro, real local
 * geography, a named Gas Safe engineer, a real job photo, the live 5.0 rating and
 * — where we have them — genuine, town-matched Google reviews (see
 * seo/review-locations.md). That trust + depth is exactly what the ranking
 * competitors lack.
 *
 * LAUNCH WAVE 1 = LOCAL_TOWNS below (review-backed core + flagship Hassocks).
 * WAVE_2_TOWNS are built but held back until they have their own review/photo.
 */

/** Services shown as full sections on every town page, in this order. */
export const SECTION_SERVICE_SLUGS = [
  "gas-safety-certificate",
  "boiler-servicing",
] as const;

/** Services linked (not expanded) lower down the page. */
export const ALSO_SERVICE_SLUGS = [
  "boiler-repairs",
  "boiler-heating-installation",
  "gas-appliances",
] as const;

/** A genuine, town-matched Google review (confirmed by Jamie; see review-locations.md). */
export type TownReview = { name: string; text: string };

export type Town = {
  slug: string;
  name: string;
  postcode: string;
  /** Neighbouring places — used for coverage copy. */
  nearby: string[];
  coast?: boolean;
  /** Answer-first, genuinely-local intro (≈50–90 words). Unique per town. */
  intro: string;
  /** One-line town-specific card blurb for the /areas hub (distinct per town). */
  blurb?: string;
  /** Real neighbourhoods/landmarks (factual geography — never fabricated jobs). */
  areas?: string[];
  /** Town-specific angle per section service, keyed by service slug. */
  serviceAngles: Record<string, string>;
  /** Genuine town-specific FAQs. */
  faqs: Faq[];
  /** Hero photo (real JDH job photo). Falls back to a default if unset. */
  photo?: string;
  photoAlt?: string;
  /** CSS object-position for the /areas card's 16:10 crop. Portrait photos
      crop centre by default, which can cut Jamie's face off — set e.g.
      "50% 18%" to bias the crop toward the top of the photo. */
  photoPosition?: string;
  /** Genuine Google reviews from customers in this town. */
  reviews?: TownReview[];
};

const DEFAULT_PHOTO = "/images/work/bosch-service.jpg";

// ---------------------------------------------------------------------------
// WAVE 1 — live launch set (review-backed core + Hassocks)
// ---------------------------------------------------------------------------
export const LOCAL_TOWNS: Town[] = [
  {
    slug: "haywards-heath",
    name: "Haywards Heath",
    postcode: "RH16",
    nearby: ["Lindfield", "Cuckfield", "Wivelsfield"],
    intro:
      `Need a boiler serviced, a landlord certificate or a gas engineer in Haywards Heath? We're JDH Gas Services, a Gas Safe registered business based a short drive away in Burgess Hill, covering all of Haywards Heath, from the Victorian terraces around the station and Bentswood to the newer homes near the Princess Royal Hospital. Honest advice and a proper job, every visit. Call ${SITE.phoneDisplay} to book.`,
    areas: [
      "the station & Boltro Road",
      "Bentswood",
      "Lucastes",
      "Franklynn",
      "Gander Hill",
      "Ashenground",
      "the Princess Royal Hospital area",
    ],
    serviceAngles: {
      "gas-safety-certificate":
        "Haywards Heath has a busy rental market around the station and town centre, so we keep landlord CP12s simple: a digital certificate by email, a free reminder when the next one's due, and we'll arrange access directly with your tenants or letting agent.",
      "boiler-servicing":
        "Haywards Heath homes run from older floor-standing boilers in the Victorian terraces to modern combis on the newer estates. Whatever the age, your first service with us is a full strip-down: 1 to 2 hours with the burner out and the heat exchanger cleaned, plus a flue gas analysis and a written record for your warranty.",
    },
    blurb:
      "Victorian terraces by the station, newer estates, and simple CP12s for the town's busy rental market.",
    photo: "/images/work/area-bosch-open-service.jpg",
    photoAlt:
      "A Bosch boiler opened up for a service by JDH Gas Services, covering Haywards Heath, with the JDH work mat below",
    photoPosition: "50% 90%",
    reviews: [
      {
        name: "Clare O",
        text: "Jamie arrived within the time frame given and was friendly, polite and efficient - did the boiler service and discussed the outcome. Really good experience and would recommend 😊 thanks so much!",
      },
      {
        name: "Paul S",
        text: "What a great service, excellent communication, before during and after. Couldn’t recommend Jamie highly enough.",
      },
      {
        name: "Cobie VH",
        text: "Jamie’s has great communication. Extremely polite and helpful. Very thorough work and I wouldn’t have known he was here most of the time. Very tidy and considerate. I highly recommend Jamie.",
      },
      {
        name: "Nicole Wood",
        text: "Jamie completed a boiler service and notified me of a leak. He contacted the cover provider and got authorisation to proceed with the work which he was able to do straight away. He was very friendly and professional, I wouldn't hesitate to use him again or recommend to others.",
      },
      {
        name: "Emma Covey",
        text: "Jamie did a fantastic job and not only identified some issues with our boiler but worked with the mains gas supplier to resolve everything.   Very personable and efficient.",
      },
    ],
    faqs: [
      {
        q: "Do you cover Haywards Heath for boiler servicing and repairs?",
        a: "Yes. We're based in Burgess Hill, just a few minutes away, and work across Haywards Heath, Lindfield and Cuckfield regularly. Send us your postcode and we'll confirm a same-week slot where we can.",
      },
      {
        q: "Can you do a landlord gas safety certificate (CP12) in Haywards Heath?",
        a: "Yes. We issue CP12 certificates for landlords and agents right across Haywards Heath and RH16, with a digital copy by email and a free reminder when your renewal is due.",
      },
      {
        q: "What does a boiler service in Haywards Heath include?",
        a: "Your first service with us is a full strip-down. We take out the burner, clean the heat exchanger, check the seals and electrodes, and run a flue gas analysis. It takes 1 to 2 hours, and you get a written record that keeps your manufacturer's warranty valid.",
      },
    ],
  },
  {
    slug: "hassocks",
    name: "Hassocks",
    postcode: "BN6",
    nearby: ["Keymer", "Ditchling", "Hurstpierpoint"],
    intro:
      `Looking for a gas engineer in Hassocks? We're JDH Gas Services, Gas Safe registered and based just up the road in Burgess Hill, so Hassocks is one of our closest patches: usually a quick trip to Stonepound crossroads, Adastra Park or out towards Keymer. Boiler servicing, landlord certificates, repairs and maintenance, all done properly, with clear advice each time. Call ${SITE.phoneDisplay}.`,
    areas: [
      "Stonepound crossroads",
      "Adastra Park",
      "Friars Oak",
      "Parklands",
      "the Keymer side",
    ],
    serviceAngles: {
      "gas-safety-certificate":
        "Plenty of Hassocks homes near the station are let to Brighton and London commuters, so we keep landlord CP12s painless: flexible access around tenants, a digital certificate the same day where we can, and a reminder before the next one's due.",
      "boiler-servicing":
        "Hassocks is only a few minutes from our Burgess Hill base, so your engineer isn't rushing between jobs. Your first service with us is a full strip-down taking 1 to 2 hours, with every reading written down and the record kept on file for next year.",
    },
    blurb:
      "One of our closest patches, only a quick trip from Burgess Hill, Stonepound to the Keymer side.",
    photo: "/images/work/area-worcester-greenstar.jpg",
    photoAlt:
      "A Worcester Greenstar boiler serviced by JDH Gas Services, covering Hassocks, with the JDH work mat below",
    photoPosition: "50% 82%",
    reviews: [
      {
        name: "Ann Karlsson",
        text: "Jamie was very professional and turned up on time. He also carried out some work which was needed.",
      },
      {
        name: "Philippe Grevoz",
        text: "A very committed and determined engineer. The issue with my boiler was complex and new to him but instead of giving up or handing the problem over to someone else he studied and tested things until it was fixed!",
      },
      {
        name: "Adam",
        text: "Jamie conducted my annual boiler service. Easy to book with good communication prior to the visit. Thorough and friendly service. Easy to recommend.",
      },
    ],
    faqs: [
      {
        q: "How quickly can you get to Hassocks?",
        a: "Hassocks is one of our closest areas (we're just up the road in Burgess Hill), so we can often get there within the same week, and quickly for a breakdown. Drop us your postcode and we'll give you a time.",
      },
      {
        q: "Do you issue landlord gas safety certificates (CP12) in Hassocks?",
        a: "Yes. We provide CP12 certificates for landlords and letting agents across Hassocks, Keymer and BN6, with a digital copy by email and a free renewal reminder.",
      },
      {
        q: "How long does a boiler service take in Hassocks?",
        a: "Your first service with us takes 1 to 2 hours, because it's a full strip-down: the boiler is opened up, the burner and heat exchanger are cleaned, and every reading is recorded. We remind you when the next one is due.",
      },
    ],
  },
  {
    slug: "hove",
    name: "Hove",
    postcode: "BN3",
    nearby: ["Portslade", "Brighton"],
    coast: true,
    intro:
      `Need a Gas Safe engineer in Hove? We're JDH Gas Services, based in Burgess Hill and covering Hove as part of our coastal patch. Hove's mix of mansion flats, Victorian conversions and family homes keeps the work varied, from awkward flat installs to straightforward combi services. Boiler servicing, landlord CP12s and repairs, done properly with honest advice. Call ${SITE.phoneDisplay} to book.`,
    serviceAngles: {
      "gas-safety-certificate":
        "Hove has one of the busiest rental markets on the coast, so we make landlord CP12s easy: digital certificates by email, free renewal reminders, and access arranged directly with tenants or your agent.",
      "boiler-servicing":
        "From mansion-flat boilers to family-home combis, we give every Hove boiler a full, by-the-book annual service, and explain what we find in plain terms.",
    },
    blurb:
      "Mansion flats, Victorian conversions and family homes: the heart of our coastal patch.",
    photo: "/images/work/area-glowworm-kitchen.jpg",
    photoAlt:
      "A Glow-worm boiler looked after by JDH Gas Services, covering Hove, with the JDH work mat on the worktop",
    photoPosition: "50% 78%",
    reviews: [
      {
        name: "Eros Negri",
        text: "Fantastic service from Jamie! Communication was clear from the start, he arrived on time, and was professional, clean, and tidy throughout. He carefully explained everything and carried out the gas hob swap as well as a gas safety certificate efficiently. Highly skilled and reliable - couldn't recommend him more.",
      },
      {
        name: "Debbie Murray",
        text: "Excellent service, professional as well as very helpful. Clean and tidy when carrying out the service. I would highly recommend 👍",
      },
    ],
    faqs: [
      {
        q: "Do you cover Hove, even though you're in Burgess Hill?",
        a: "Yes. Hove is part of our regular coastal coverage, and plenty of engineers travel further than that. Send us your postcode and we'll confirm what we can do and when.",
      },
    ],
  },
  {
    slug: "portslade",
    name: "Portslade",
    postcode: "BN41",
    nearby: ["Hove", "Southwick"],
    coast: true,
    intro:
      `After a gas engineer in Portslade? We're JDH Gas Services, Gas Safe registered in Burgess Hill, covering Portslade, from the old village up to the seafront, alongside neighbouring Hove. Boiler servicing, landlord certificates, repairs and maintenance, all done properly, with honest advice and a tidy finish. Call ${SITE.phoneDisplay}.`,
    serviceAngles: {
      "gas-safety-certificate":
        "Landlord CP12 certificates across Portslade and BN41: a digital copy by email, free renewal reminders and access sorted with your tenants.",
      "boiler-servicing":
        "A thorough annual boiler service anywhere in Portslade, from the old village to the seafront, done properly and without rushing.",
    },
    blurb:
      "From the old village up to the seafront, covered alongside Hove on our coastal runs.",
    photo: "/images/work/area-ideal-logic-cupboard.jpg",
    photoAlt:
      "An Ideal Logic boiler looked after by JDH Gas Services, covering Portslade, with the JDH work mat below",
    photoPosition: "50% 100%",
    reviews: [
      {
        name: "Emma Buckwell",
        text: "Jamie came through Ovo to look at our boiler after the first guy couldn't fix it. He managed to get our heating working again and sorted the problem. Jamie is a very polite, friendly young man and very professional. Would certainly recommend him. Left it tidy too.",
      },
    ],
    faqs: [
      {
        q: "Do you cover Portslade?",
        a: "Yes. Portslade's part of our coastal coverage alongside Hove. Send us your postcode and we'll let you know when we can get to you.",
      },
    ],
  },
  {
    slug: "hurstpierpoint",
    name: "Hurstpierpoint",
    postcode: "BN6",
    nearby: ["Hassocks", "Sayers Common", "Albourne"],
    intro:
      `Looking for a Gas Safe engineer in Hurstpierpoint? We're JDH Gas Services, based just over in Burgess Hill, so Hurstpierpoint is one of our closest patches: an easy run to the High Street, Western Road or out towards Sayers Common. Boiler servicing, landlord certificates, repairs and maintenance, all done properly, with clear advice on every visit. Call ${SITE.phoneDisplay}.`,
    areas: ["the High Street", "Western Road", "Cuckfield Road"],
    serviceAngles: {
      "gas-safety-certificate":
        "We issue landlord CP12 certificates across Hurstpierpoint and BN6: a digital copy by email, a free reminder when it's due, and we'll arrange access with your tenants or agent.",
      "boiler-servicing":
        "From the village-centre cottages to the newer closes, we give every Hurstpierpoint boiler a thorough, by-the-book annual service: no rushing, and a clear summary of anything we find.",
    },
    blurb:
      "An easy run from Burgess Hill, from the High Street cottages to the newer closes.",
    photo: "/images/work/area-worcester-kitchen-cupboard.jpg",
    photoAlt:
      "A Worcester boiler serviced by JDH Gas Services, covering Hurstpierpoint, with the JDH work mat on the worktop",
    photoPosition: "50% 100%",
    reviews: [
      {
        name: "Sarah Minnis",
        text: "Thank you Jamie for the great job today. Highly recommend!",
      },
      {
        name: "Andy Wagstaff",
        text: "Jamie serviced our boiler and did a really good job. He is very conscientious, polite and his communication from start to finish was excellent. Recommended.",
      },
      {
        name: "Leon Ellerton",
        text: "Excellent, thorough and polite",
      },
    ],
    faqs: [
      {
        q: "Do you cover Hurstpierpoint?",
        a: "Yes. Hurstpierpoint is one of our closest areas to Burgess Hill, so we're there regularly. Send your postcode and we'll confirm a same-week slot where we can.",
      },
      {
        q: "Can you do a landlord gas safety certificate (CP12) in Hurstpierpoint?",
        a: "Yes, for landlords and letting agents across Hurstpierpoint and BN6, with a digital certificate by email and a free renewal reminder.",
      },
    ],
  },
  {
    slug: "lewes",
    name: "Lewes",
    postcode: "BN7",
    nearby: ["Ringmer", "Kingston", "Ditchling"],
    intro:
      `Need a Gas Safe engineer in Lewes? We're JDH Gas Services, covering the county town from our Burgess Hill base. Lewes runs from steep-street period houses near the Castle and Cliffe to the newer estates out towards Landport and Nevill, so we see everything from older system boilers to modern combis. Boiler servicing, landlord CP12s, repairs and maintenance: honest advice and tidy work. Call ${SITE.phoneDisplay}.`,
    areas: ["the Castle & Cliffe", "Landport", "Nevill", "Wallands"],
    serviceAngles: {
      "gas-safety-certificate":
        "Lewes has a deep rental market, so we keep landlord CP12s simple: a digital certificate by email, a free renewal reminder, and access arranged with your tenants or agent.",
      "boiler-servicing":
        "Lewes's older, characterful homes often have boilers in awkward spots. We take the time to service them properly wherever they are, and explain anything we find in plain terms.",
    },
    blurb:
      "Steep-street period houses to the newer estates, with boilers in awkward spots done properly.",
    photo: "/images/work/analyser-worcester.jpg",
    photoAlt:
      "JDH Gas Services engineer covering Lewes, diagnosing a boiler with a flue gas analyser",
    reviews: [
      {
        name: "Gary Eke",
        text: "Jamie first visited us under our Ovo cover to fix a fault with our boiler that was left over from a previous plumber. He was extremely professional, personable and friendly, not to mention meticulous. After carefully working through the faults, he was able to find the cause of the problem and came back at the earliest opportunity with a replacement part to solve the problem. We have already had him back to fix an issue with our radiators! Can't recommend Jamie highly enough.",
      },
      {
        name: "Sabrina Edwards",
        text: "Jamie was excellent, did a very thorough job with our boiler service & even had an unexpected replacement part to hand right away! We recommend him highly & will call him first for any issues with our system.",
      },
    ],
    faqs: [
      {
        q: "Do you cover Lewes?",
        a: "Yes. We cover Lewes and the surrounding villages from Burgess Hill. Send us your postcode and we'll let you know the soonest we can get to you.",
      },
      {
        q: "Can you issue a landlord gas safety certificate (CP12) in Lewes?",
        a: "Yes, for landlords and agents across Lewes and the BN7/BN8 area, with a digital copy by email and a reminder when it's next due.",
      },
    ],
  },
  {
    slug: "henfield",
    name: "Henfield",
    postcode: "BN5",
    nearby: ["Small Dole", "Woodmancote", "Partridge Green"],
    intro:
      `After a Gas Safe engineer in Henfield? We're JDH Gas Services, covering Henfield and the surrounding villages from nearby Burgess Hill. From the High Street and village cottages to the newer closes off the Brighton Road, we look after boilers and heating of every age. Servicing, landlord certificates, repairs and maintenance, all done properly, with a tidy finish. Call ${SITE.phoneDisplay}.`,
    areas: ["the High Street", "Brighton Road", "Small Dole", "Woodmancote"],
    serviceAngles: {
      "gas-safety-certificate":
        "Landlord CP12 certificates across Henfield and BN5: a digital certificate by email, a free renewal reminder, and we'll sort access with your tenants.",
      "boiler-servicing":
        "A full, unhurried annual boiler service anywhere in Henfield, keeping your boiler safe, efficient and within its warranty.",
    },
    blurb:
      "Henfield and the villages around it: boilers and heating of every age.",
    photo: "/images/work/bosch-rafters-controls.jpg",
    photoAlt:
      "JDH Gas Services engineer covering Henfield, working on a Bosch boiler tucked under the rafters",
    reviews: [
      {
        name: "Max",
        text: "We hired Jamie to carry out some gas work for us and he did a fantastic job. He was professional, efficient and even left everything clean and tidy afterwards. Highly recommended!",
      },
    ],
    faqs: [
      {
        q: "Do you cover Henfield?",
        a: "Yes. We cover Henfield and nearby villages from Burgess Hill. Drop us your postcode and we'll confirm a slot.",
      },
    ],
  },
  {
    slug: "horsham",
    name: "Horsham",
    postcode: "RH12",
    nearby: ["Southwater", "Broadbridge Heath", "Roffey"],
    intro:
      `Need a gas engineer in Horsham? We're JDH Gas Services, Gas Safe registered and based in Burgess Hill, covering Horsham as the north-west edge of our patch. From the older terraces around the town centre and Roffey to the newer developments at Highwood and Kilnwood Vale, we look after boiler servicing, landlord CP12s, repairs and maintenance: honest advice and tidy work on every visit. Call ${SITE.phoneDisplay} to book.`,
    areas: [
      "the town centre & Carfax",
      "Roffey",
      "Southwater",
      "Broadbridge Heath",
      "Highwood Village",
      "Kilnwood Vale",
    ],
    serviceAngles: {
      "gas-safety-certificate":
        "Horsham has one of the busiest rental markets in our patch, so we keep landlord CP12s simple across RH12 and RH13: flexible access with your tenants or agent, a digital certificate by email and a free reminder before renewal.",
      "boiler-servicing":
        "Horsham runs from older town-centre terraces to brand-new estates where the boiler is still under warranty. An annual service keeps that warranty valid, and we do it by the book, with no rushing.",
    },
    blurb:
      "The north-west edge of our patch: town-centre terraces to the new estates at Highwood and Kilnwood Vale.",
    photo: "/images/work/analyser-probe-service.jpg",
    photoAlt:
      "JDH Gas Services engineer covering Horsham, testing a boiler with a flue gas analyser probe",
    reviews: [
      {
        name: "Gary Woolnough",
        text: "First class service from Jamie very professional thank you",
      },
      {
        name: "Diana Dodds",
        text: "Excellent and diligent engineer, hope he does my gas boiler service when next due",
      },
      {
        name: "Suriani Hulbert",
        text: "Excellent service. Jamie carried out a very thorough inspection and identified issue with our external water flow that had been missed by four previous engineers during their annual services. Professional and meticulous throughout. Highly recommend.",
      },
    ],
    faqs: [
      {
        q: "Do you cover Horsham?",
        a: "Yes. Horsham is about half an hour from our Burgess Hill base and we cover the whole RH12 and RH13 area, including Southwater and Broadbridge Heath. Send us your postcode and we'll confirm a slot.",
      },
      {
        q: "Do you do landlord gas safety certificates (CP12) in Horsham?",
        a: "Yes. We issue CP12 certificates for landlords and letting agents across Horsham, RH12 and RH13, with a digital copy by email and a free renewal reminder.",
      },
    ],
  },
  {
    slug: "cuckfield",
    name: "Cuckfield",
    postcode: "RH17",
    nearby: ["Haywards Heath", "Lindfield", "Ansty"],
    intro:
      `Need a Gas Safe engineer in Cuckfield? We're JDH Gas Services, based just down the road in Burgess Hill, looking after boilers and heating across Cuckfield's village homes and the newer properties towards Haywards Heath. Older cottages often have boilers tucked into awkward cupboards and lofts, which is no problem for a proper, unhurried service. Boiler servicing, landlord certificates, repairs and maintenance. Call ${SITE.phoneDisplay}.`,
    serviceAngles: {
      "gas-safety-certificate":
        "We issue landlord CP12 certificates across Cuckfield and the wider RH17 area: a digital copy by email, a reminder when it's due, and we'll sort access with your tenants.",
      "boiler-servicing":
        "Cuckfield's older village properties often hide their boilers away in cupboards and lofts; we take the time to service them properly wherever they are, and explain anything we find.",
    },
    blurb:
      "Village homes and older cottages with boilers in awkward spots, minutes from our Burgess Hill base.",
    photo: "/images/work/worcester-controls-check.jpg",
    photoAlt:
      "JDH Gas Services engineer covering Cuckfield, checking the controls on a Worcester boiler",
    faqs: [
      {
        q: "Do you cover Cuckfield?",
        a: "Yes. Cuckfield's just a few minutes from our Burgess Hill base, so we're there regularly. Send your postcode and we'll confirm a slot.",
      },
    ],
  },
  {
    slug: "ditchling",
    name: "Ditchling",
    postcode: "BN6",
    nearby: ["Hassocks", "Keymer", "Westmeston"],
    intro:
      `After a gas engineer in Ditchling? We're JDH Gas Services, Gas Safe registered in nearby Burgess Hill, and Ditchling's period cottages and village homes are right on our regular route out towards the Downs. For an annual boiler service, a landlord certificate or a repair, you get honest advice and a careful, tidy job every time. Call ${SITE.phoneDisplay} to book.`,
    serviceAngles: {
      "gas-safety-certificate":
        "Landlord CP12 certificates across Ditchling and BN6, with a digital copy by email and a free reminder when your renewal's due.",
      "boiler-servicing":
        "Ditchling's older cottages can have characterful, tucked-away boilers. We service them carefully and by the book, with no rushing.",
    },
    blurb:
      "Period cottages and village homes on our regular route out towards the Downs.",
    photo: "/images/work/boiler-panel-work.jpg",
    photoAlt:
      "JDH Gas Services engineer covering Ditchling, working on an open boiler during a service",
    faqs: [
      {
        q: "Do you cover Ditchling?",
        a: "Yes. Ditchling is on our regular route from Burgess Hill towards the Downs, so we're there often. Drop us your postcode for a slot.",
      },
    ],
  },
  {
    slug: "lindfield",
    name: "Lindfield",
    postcode: "RH16",
    nearby: ["Haywards Heath", "Cuckfield"],
    intro:
      `Looking for a Gas Safe engineer in Lindfield? We're JDH Gas Services, based a short drive away in Burgess Hill. Lindfield's conservation-area homes and High Street properties are only minutes from Haywards Heath and well within our patch. Boiler servicing, landlord certificates, repairs and maintenance, done properly, with clear advice on every visit. Call ${SITE.phoneDisplay}.`,
    serviceAngles: {
      "gas-safety-certificate":
        "CP12 landlord certificates across Lindfield and RH16: straightforward, digital, with a free renewal reminder.",
      "boiler-servicing":
        "From period homes on the High Street to newer builds, we give every Lindfield boiler a thorough annual service, without the rush.",
    },
    blurb:
      "Conservation-area homes and High Street properties, minutes from Haywards Heath.",
    photo: "/images/work/worcester-service-complete.jpg",
    photoAlt:
      "A Worcester boiler freshly serviced by JDH Gas, with the Gas Safe registered mat laid out",
    faqs: [
      {
        q: "Do you cover Lindfield?",
        a: "Yes. Lindfield's just minutes from Haywards Heath and our Burgess Hill base, so we're there regularly. Send your postcode and we'll confirm a time.",
      },
    ],
  },
  {
    slug: "wivelsfield",
    name: "Wivelsfield",
    postcode: "RH17",
    nearby: ["Haywards Heath", "Burgess Hill", "Ditchling"],
    intro:
      `Need a boiler engineer in Wivelsfield? We're JDH Gas Services, Gas Safe registered just down the road in Burgess Hill, so Wivelsfield and Wivelsfield Green are part of our everyday coverage. Boiler servicing, landlord CP12s, repairs and maintenance: honest advice and proper work, every time. Call ${SITE.phoneDisplay} to get booked in.`,
    serviceAngles: {
      "gas-safety-certificate":
        "Landlord gas safety certificates across Wivelsfield and Wivelsfield Green, with a digital copy by email and a free renewal reminder.",
      "boiler-servicing":
        "Being right on the edge of Burgess Hill, Wivelsfield is a quick trip for us: a thorough annual service that keeps your boiler safe and warranty-valid.",
    },
    blurb:
      "Right on the edge of Burgess Hill: Wivelsfield and Wivelsfield Green are everyday territory.",
    photo: "/images/work/worcester-service-gloved.jpg",
    photoPosition: "50% 15%",
    photoAlt:
      "JDH Gas Services engineer covering Wivelsfield, servicing the internals of an open Worcester boiler",
    faqs: [
      {
        q: "Do you cover Wivelsfield?",
        a: "Yes. Wivelsfield and Wivelsfield Green sit right next to our Burgess Hill base, so they're part of our everyday patch. Send a postcode for a slot.",
      },
    ],
  },
  {
    slug: "keymer",
    name: "Keymer",
    postcode: "BN6",
    nearby: ["Hassocks", "Ditchling"],
    intro:
      `Looking for a gas engineer in Keymer? We're JDH Gas Services, Gas Safe registered and based nearby in Burgess Hill. Keymer blends straight into Hassocks at the foot of the Downs, so it's one of our closest and quickest areas to reach. Boiler servicing, landlord certificates, repairs and maintenance, all done properly and explained clearly. Call ${SITE.phoneDisplay}.`,
    serviceAngles: {
      "gas-safety-certificate":
        "CP12 landlord certificates across Keymer and BN6: flexible tenant access, a same-day digital certificate where we can, and a free renewal reminder.",
      "boiler-servicing":
        "Keymer's a quick hop from Burgess Hill, so we can usually fit a thorough annual service in promptly.",
    },
    blurb:
      "Tucked between Hassocks and Ditchling, one of our closest patches.",
    photo: "/images/work/worcester-service-profile.jpg",
    photoPosition: "50% 24%",
    photoAlt:
      "JDH Gas Services engineer covering Keymer, working on an open Worcester boiler during a service",
    faqs: [
      {
        q: "How quickly can you reach Keymer?",
        a: "Keymer's one of our closest areas (minutes from Burgess Hill), so we can usually get there the same week, and fast for a breakdown.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// WAVE 2 — built, but held back until each has its own review/photo. Not wired
// to the route or sitemap yet; promote into LOCAL_TOWNS when ready.
// ---------------------------------------------------------------------------
export const WAVE_2_TOWNS: Town[] = [
  {
    slug: "lancing",
    name: "Lancing",
    postcode: "BN15",
    nearby: ["Shoreham-by-Sea", "Sompting"],
    coast: true,
    intro:
      `Looking for a Gas Safe engineer in Lancing? We're JDH Gas Services, based in Burgess Hill and covering Lancing, between Shoreham and Worthing, as the western edge of our coastal patch. Boiler servicing, landlord CP12s, repairs and maintenance, done properly, with clear advice every time. Call ${SITE.phoneDisplay} to book in.`,
    serviceAngles: {
      "gas-safety-certificate":
        "CP12 landlord certificates across Lancing and BN15, with a digital certificate by email and a free renewal reminder.",
      "boiler-servicing":
        "A full, unhurried annual boiler service anywhere in Lancing, keeping your boiler safe, efficient and within warranty.",
    },
    faqs: [
      {
        q: "Do you cover Lancing?",
        a: "Yes. Lancing marks the western edge of our coastal coverage, between Shoreham and Worthing. Drop us your postcode and we'll confirm.",
      },
    ],
  },
];

/** Resolved service content for the full sections, in display order. */
export const SECTION_SERVICES: ServiceContent[] = SECTION_SERVICE_SLUGS.map(
  (slug) => getService(slug)!,
);

/** Resolved service content for the "also offered" links. */
export const ALSO_SERVICES: ServiceContent[] = ALSO_SERVICE_SLUGS.map(
  (slug) => getService(slug)!,
);

/**
 * Town-specific blurbs for the three secondary services (repairs, installation,
 * gas appliances). Kept lighter than the two full lead sections on purpose — the
 * canonical depth stays on the /services hubs — but written per-town so each page
 * genuinely covers all five services without becoming a duplicated template.
 */
const ALSO_ANGLES: Record<string, Record<string, string>> = {
  "haywards-heath": {
    "boiler-repairs":
      "Lost heating or hot water in Haywards Heath? We carry out fast, honest repairs on all major boiler makes, from the older systems in the Victorian terraces to modern combis on the newer estates.",
    "boiler-heating-installation":
      "Planning a new boiler in Haywards Heath? From a like-for-like swap to a full system upgrade (Glow-worm, Vaillant, Ideal and Worcester Bosch), with a clear fixed quote.",
    "gas-appliances":
      "Gas hob or cooker fitting in Haywards Heath: we install, swap and tightness-test gas appliances, including ones you've bought yourself.",
  },
  hassocks: {
    "boiler-repairs":
      "Heating trouble in Hassocks? We're only a few minutes away in Burgess Hill, so we can usually reach a breakdown quickly and give you an honest fix or quote.",
    "boiler-heating-installation":
      "New boiler in Hassocks: a like-for-like swap or a full system upgrade, fitted properly with a fixed price up front and the warranty registered.",
    "gas-appliances":
      "Gas hob and cooker installation in Hassocks, safely fitted, swapped and tightness-tested.",
  },
  hove: {
    "boiler-repairs":
      "Boiler broken down in Hove? We repair all major makes, including the awkward mansion-flat and conversion setups Hove is full of. Send us the fault and we'll get you booked in.",
    "boiler-heating-installation":
      "New boiler in Hove: we handle flat and family-home installs alike, with honest advice on the right boiler and a clear fixed quote.",
    "gas-appliances":
      "Gas hob and cooker fitting in Hove: safely installed and tested, and happy to fit an appliance you've already bought.",
  },
  portslade: {
    "boiler-repairs":
      "Heating or hot water down in Portslade? We carry out reliable repairs on all major boiler makes, from the old village down to the seafront.",
    "boiler-heating-installation":
      "New boiler or heating system in Portslade, fitted properly with a clear fixed quote and your manufacturer's warranty registered.",
    "gas-appliances":
      "Gas hob and cooker installation in Portslade: safe fitting, removal and tightness testing.",
  },
  hurstpierpoint: {
    "boiler-repairs":
      "Boiler fault in Hurstpierpoint? We're just over in Burgess Hill, so we can usually get to a breakdown quickly with an honest diagnosis and quote.",
    "boiler-heating-installation":
      "New boiler in Hurstpierpoint, from a like-for-like swap to a full upgrade. Glow-worm, Vaillant, Ideal and Worcester Bosch, fixed quote up front.",
    "gas-appliances":
      "Gas hob and cooker fitting in Hurstpierpoint, safely installed and tightness-tested.",
  },
  lewes: {
    "boiler-repairs":
      "Lost heating in Lewes? We repair all major boiler makes, including the older systems common in the town's period and hillside homes.",
    "boiler-heating-installation":
      "New boiler in Lewes: like-for-like or a full system upgrade, fitted properly with a clear fixed quote, even in trickier period properties.",
    "gas-appliances":
      "Gas hob and cooker fitting in Lewes: installed and safety-tested, including appliances you've bought yourself.",
  },
  henfield: {
    "boiler-repairs":
      "Boiler or heating fault in Henfield? We carry out honest, reliable repairs on all major makes across the village and surrounding lanes.",
    "boiler-heating-installation":
      "New boiler in Henfield, from a like-for-like swap to a full heating system, with a clear fixed quote and the warranty registered.",
    "gas-appliances":
      "Gas hob and cooker installation in Henfield: safely fitted, swapped and tightness-tested.",
  },
};

/** Town-specific angle for any of the five services (lead two + secondary three). */
export function serviceAngle(town: Town, serviceSlug: string): string | undefined {
  return town.serviceAngles[serviceSlug] ?? ALSO_ANGLES[town.slug]?.[serviceSlug];
}

export function getTown(slug: string): Town | undefined {
  return LOCAL_TOWNS.find((t) => t.slug === slug);
}

/** Hero photo for a town, falling back to the default service image. */
export function townPhoto(town: Town): { src: string; alt: string } {
  return {
    src: town.photo ?? DEFAULT_PHOTO,
    alt:
      town.photoAlt ??
      `JDH Gas Services engineer covering ${town.name}, servicing a boiler`,
  };
}

/** The other live towns, for the "areas I cover" internal-link mesh. */
export function otherTowns(town: Town): Town[] {
  return LOCAL_TOWNS.filter((t) => t.slug !== town.slug);
}

/** Town-page meta title. */
export function townMetaTitle(town: Town): string {
  return `Boiler Service & Gas Engineer in ${town.name} | JDH Gas`;
}

/** Town-page meta description. */
export function townMetaDescription(town: Town): string {
  return `Gas Safe registered heating experts covering ${town.name} (${town.postcode}): boiler servicing, repairs and landlord gas safety certificates. Rated 5.0 on Google.`;
}

/** Absolute URL for a town page, used in canonical + JSON-LD. */
export function townUrl(slug: string): string {
  return `${SITE.url}/${slug}`;
}
