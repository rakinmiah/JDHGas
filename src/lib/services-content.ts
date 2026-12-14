import type { Faq } from "@/components/sections/FaqSection";

export type ServiceCard = { title: string; body: string; icon?: string };

export type ServiceBlock = {
  heading: string;
  body?: string;
  bullets?: string[];
  /** Rendered as its own alternating section of icon cards. */
  cards?: ServiceCard[];
};

export type ServiceContent = {
  slug: string;
  navTitle: string;
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  /** Answer-first lead paragraph (40–80 words). */
  lead: string;
  blocks: ServiceBlock[];
  image: string;
  imageAlt: string;
  /** Optional focus point for the hero crop (CSS object-position). */
  imagePosition?: string;
  serviceType: string;
  faqs: Faq[];
  /** Optional "from" price (GBP). Shown in the hero facts row and the Service schema offer. */
  priceFrom?: number;
  /** Short facts row under the hero: what a buyer (or an AI answer) needs at a glance. */
  glance?: { label: string; value: string }[];
  /** A short evidence section with cited figures (GEO: statistics + cited sources lift AI visibility). */
  evidence?: { heading: string; body: string; points: { text: string; source: Source }[] };
  /** Per-make warranty rules, each linked to the manufacturer's own terms. */
  warranty?: { heading: string; body: string; makes: { make: string; rule: string; source: Source }[] };
  /** Verbatim Google reviews about this service only (never paraphrased). Town only when confirmed. */
  serviceReviews?: { heading: string; items: { name: string; town?: string; text: string }[] };
  /** Pages the facts on this page come from, listed at the foot of the page. */
  sources?: Source[];
  /** Who checked the page and when (freshness + expertise signal), shown with the sources. */
  reviewed?: string;
};

export type Source = { label: string; href: string };

export const SERVICE_CONTENT: ServiceContent[] = [
  {
    slug: "boiler-servicing",
    navTitle: "Boiler servicing",
    eyebrow: "Boiler servicing",
    h1: "Boiler servicing in Burgess Hill",
    // From £109 shown (Jamie, 14 Dec 2026), replacing the no-price decision of
    // 2 Dec. Two options: in-depth (£109, 1 to 1.5 hours) and full strip-down
    // (£139, 1.5 to 2.5 hours); only "from £109" is shown, the strip-down price
    // appears at booking. The first visit is NOT always a strip-down.
    priceFrom: 109,
    metaTitle: "Boiler Service in Burgess Hill from £109 | JDH Gas",
    metaDescription:
      "Gas Safe boiler servicing in Burgess Hill and Mid Sussex from £109: in-depth or full strip-down, flue gas analysis and a written warranty record.",
    lead: "A boiler service from JDH Gas starts at £109. Choose our in-depth service, with thorough full safety checks and a flue gas analysis in 1 to 1.5 hours, or a full strip-down that goes the extra mile, taking 1.5 to 2.5 hours. You pick a four-hour arrival slot when you book, and you get a written record that keeps your manufacturer's warranty valid.",
    image: "/images/work/bosch-service.jpg",
    imageAlt: "A JDH Gas Services engineer from Burgess Hill servicing the internals of a boiler during an annual service",
    serviceType: "Boiler Servicing",
    glance: [
      { label: "Price", value: "From £109" },
      { label: "Choose", value: "In-depth or full strip-down" },
      { label: "Arrival", value: "In the four-hour slot you book" },
      { label: "Gas Safe registered", value: "No. 977838" },
    ],
    blocks: [
      {
        heading: "Two ways to service your boiler",
        body: "Both are done to your boiler manufacturer's instructions by a Gas Safe registered engineer.",
        cards: [
          {
            title: "In-depth service",
            body: "Thorough, full safety checks, a flue gas analysis and a written record. Takes 1 to 1.5 hours. From £109.",
            icon: "ClipboardCheck",
          },
          {
            title: "Full strip-down service",
            body: "Everything in the in-depth service, and we go the extra mile: the boiler is taken apart and cleaned inside. Takes 1.5 to 2.5 hours.",
            icon: "Cog",
          },
          {
            title: "Not sure which?",
            body: "Tell us your boiler's make and how it's been running when you book, and we'll recommend the right one.",
            icon: "Wrench",
          },
        ],
      },
      {
        heading: "What we do on a service",
        body: "On a typical gas boiler. Steps marked \"Full strip-down\" are only on the strip-down service; everything else is on both.",
        bullets: [
          "We ask how the boiler has been running, then fire it up and watch it work before we open it.",
          "Flue gas analysis. We measure carbon monoxide, carbon dioxide and oxygen in the flue with a calibrated combustion analyser, and check the readings against the manufacturer's limits.",
          "We check the flue along its full length, including the joints and the outside terminal, so fumes can leave safely.",
          "We test the gas pressure and gas rate at the boiler against its data plate.",
          "Full strip-down: we take out the fan and gas valve assembly, then the burner, so we can clean the heat exchanger properly.",
          "Full strip-down: we check the seals, gaskets, spark electrode and flame sensor. If any are worn, we show you and give you a quote before fitting new ones.",
          "We take out and clean the condensate trap, and check the pipe, which is the part most likely to freeze in a cold snap.",
          "We check the expansion vessel and system pressure, and recharge the vessel if it needs it.",
          "We test the safety devices and controls, and run the boiler again before we leave.",
          "You get a written service record with the readings we took. We also complete the service page in your boiler's Benchmark record, where it has one.",
        ],
      },
      {
        heading: "After your service",
        body: "What you get when you stay with us each year.",
        cards: [
          {
            title: "A reminder when it's due",
            body: "We remind you when your next service is due, so you don't miss a year and your warranty stays protected.",
            icon: "CalendarCheck",
          },
          {
            title: "Your boiler's history on file",
            body: "We keep a record of every visit and compare each year's readings with the last, so we spot a boiler that's starting to drift.",
            icon: "ClipboardCheck",
          },
          {
            title: "First call on breakdowns",
            body: "If your boiler breaks down, our service customers come first when we're busy in winter.",
            icon: "Wrench",
          },
        ],
      },
      {
        heading: "Your appointment",
        body: "You pick a four-hour arrival slot when you book, and we arrive within it. Please make sure we can reach the boiler and see where the flue comes out. If we find anything that needs fixing, we tell you what it is and the price before doing any extra work.",
      },
      {
        heading: "When to book",
        body: "Book once every 12 months, on or before the date of your last service. Late summer and early autumn are the easiest times to get a slot before winter.",
      },
    ],
    evidence: {
      heading: "Why the flue gas check matters",
      body: "A boiler can heat the house normally and still burn badly. The analyser is the only way to see what is coming out of the flue, so we never skip it.",
      points: [
        {
          text: "The Health and Safety Executive advises that gas appliances, flues and pipework are serviced at least once a year by a Gas Safe registered engineer.",
          source: { label: "HSE: gas safety FAQs", href: "https://www.hse.gov.uk/gas/domestic/faqs.htm" },
        },
        {
          text: "A 2022 study of 750 accidental carbon monoxide deaths in England and Wales (1998 to 2019) found piped mains gas was the most common source, at 36% of cases where the source was known.",
          source: { label: "Close et al., IJERPH 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8998445" },
        },
        {
          text: "In the same study, central heating boilers were involved in 40% of the mains gas deaths. Fumes not venting properly was the most common reason recorded (39%), and a blocked flue or air intake accounted for 17%.",
          source: { label: "Close et al., IJERPH 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8998445" },
        },
      ],
    },
    warranty: {
      heading: "Keeping your boiler warranty valid",
      body: "Most boiler makers only honour their guarantee if the boiler has been serviced every year. This is what the main makes we work on say in their own terms.",
      makes: [
        {
          make: "Worcester Bosch",
          rule: "Asks for evidence that the annual service was done when you make a guarantee claim. Not meeting the terms invalidates the guarantee.",
          source: { label: "Worcester Bosch terms", href: "https://www.worcester-bosch.co.uk/service-engineer-terms-and-conditions" },
        },
        {
          make: "Vaillant",
          rule: "The boiler must be serviced every year by a Gas Safe registered engineer, with the service recorded in the Benchmark logbook.",
          source: { label: "Vaillant guarantee terms", href: "https://www.vaillant.co.uk/service/your-guarantee/domestic-boiler-guarantee/" },
        },
        {
          make: "Ideal",
          rule: "Its Max range terms say the boiler must be serviced by a Gas Safe registered engineer at the end of each 12 months after installation, or the warranty lapses.",
          source: { label: "Ideal Max warranty terms", href: "https://idealheating.com/max-confidence-warranty-terms-and-conditions" },
        },
        {
          make: "Baxi",
          rule: "Recommends a service at least once a year to keep your warranty valid.",
          source: { label: "Baxi servicing advice", href: "https://www.baxi.co.uk/help-and-advice/faqs/what-happens-at-a-boiler-service" },
        },
      ],
    },
    // Word-for-word Google reviews that mention servicing. Towns come from
    // Jamie's owner replies (seo/review-locations.md); no town where unconfirmed.
    serviceReviews: {
      heading: "What customers say about their service",
      items: [
        {
          name: "Clare O",
          town: "Haywards Heath",
          text: "Jamie arrived within the time frame given and was friendly, polite and efficient - did the boiler service and discussed the outcome. Really good experience and would recommend 😊 thanks so much!",
        },
        {
          name: "Suriani Hulbert",
          town: "Horsham",
          text: "Excellent service. Jamie carried out a very thorough inspection and identified issue with our external water flow that had been missed by four previous engineers during their annual services. Professional and meticulous throughout. Highly recommend.",
        },
        {
          name: "Andy Wagstaff",
          town: "Hurstpierpoint",
          text: "Jamie serviced our boiler and did a really good job. He is very conscientious, polite and his communication from start to finish was excellent. Recommended.",
        },
        {
          name: "Josh Cuthbert",
          text: "Outstanding service from JDH! I recently had Jamie round for an annual boiler service and could not fault him — on time, super polite with real professionalism. I won't be going anywhere else.",
        },
        {
          name: "Nasim Pakdel",
          text: "Outstanding service from JDH. Jamie was on time, professional and very polite during the annual boiler service. I highly recommend JDH and will definitely be a returning customer.",
        },
      ],
    },
    faqs: [
      { q: "How much is a boiler service?", a: "From £109 for our in-depth service. You choose between the in-depth service and a full strip-down when you book, and see the price before you pay. We are not VAT registered, so there is no VAT to add. If a part needs replacing, you get the price first and we only go ahead if you agree." },
      { q: "How long does a boiler service take?", a: "Our in-depth service takes 1 to 1.5 hours, and a full strip-down 1.5 to 2.5 hours. The Energy Saving Trust says a service can take around 40 minutes to an hour. Ours take longer because we run full safety checks and record every reading." },
      { q: "What time will you arrive?", a: "Within the four-hour slot you choose when you book. Please make sure we can get to the boiler and see where the flue comes out." },
      { q: "How often should a boiler be serviced?", a: "Once every 12 months. The Health and Safety Executive advises an annual service by a Gas Safe registered engineer, and most boiler warranties require one." },
      { q: "Do I need a service to keep my boiler warranty?", a: "For most makes, yes. Worcester Bosch, Vaillant and Ideal all make an annual service a condition of their guarantee, and Baxi recommends one to keep the warranty valid. We give you a written record each time." },
      { q: "What is flue gas analysis?", a: "We put an analyser probe into the boiler's flue to measure carbon monoxide, carbon dioxide and oxygen. The readings show whether the boiler is burning gas safely and cleanly. We check them against the manufacturer's limits and write them on your service record." },
      { q: "Is a boiler service the same as a landlord gas safety certificate?", a: "No. A service maintains the boiler. A landlord gas safety certificate (CP12) is a legal safety check of every gas appliance in a rented home. Landlords need the certificate every year." },
      { q: "Which boilers do you service?", a: "All the major makes, including Worcester Bosch, Vaillant, Ideal, Baxi, Bosch and Glow-worm. We also service heat pumps; call us for a price." },
      { q: "Which areas do you cover?", a: "We're based in Burgess Hill and service boilers across Haywards Heath, Hassocks, Hurstpierpoint, Cuckfield, Lindfield, Ditchling, Keymer, Wivelsfield, Henfield, Horsham, Lewes, Hove and Portslade." },
      { q: "What's the difference between the in-depth service and the full strip-down?", a: "Both include full safety checks, a flue gas analysis and a written record. The full strip-down goes the extra mile: we take out the fan, gas valve and burner, clean the heat exchanger and check the seals and electrodes. Not sure which you need? Ask us when you book." },
    ],
    reviewed: "Checked by Jamie Hannah, Gas Safe registered engineer (No. 977838), December 2026.",
    sources: [
      { label: "Health and Safety Executive: gas safety FAQs", href: "https://www.hse.gov.uk/gas/domestic/faqs.htm" },
      { label: "Close et al. (2022), fatal carbon monoxide poisoning in England and Wales, 1998 to 2019", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8998445" },
      { label: "Worcester Bosch: service engineer terms and conditions", href: "https://www.worcester-bosch.co.uk/service-engineer-terms-and-conditions" },
      { label: "Vaillant: domestic boiler guarantee terms", href: "https://www.vaillant.co.uk/service/your-guarantee/domestic-boiler-guarantee/" },
      { label: "Ideal Heating: Max warranty terms and conditions", href: "https://idealheating.com/max-confidence-warranty-terms-and-conditions" },
      { label: "Baxi: what happens at a boiler service", href: "https://www.baxi.co.uk/help-and-advice/faqs/what-happens-at-a-boiler-service" },
      { label: "Energy Saving Trust: boiler service explained", href: "https://energysavingtrust.org.uk/boiler-service-explained/" },
    ],
  },
  {
    slug: "gas-safety-certificate",
    navTitle: "Gas safety certificates (CP12)",
    eyebrow: "Landlord gas safety certificates",
    h1: "Landlord gas safety certificates (CP12) in Burgess Hill",
    // Price shown (Jamie, 9 Dec 2026): from £109. AI answers for landlord
    // searches picked firms that publish a CP12 price (AI check, 2 Dec 2026).
    priceFrom: 109,
    metaTitle: "Landlord Gas Safety Certificate (CP12) Burgess Hill | JDH",
    metaDescription:
      "Landlord gas safety certificates (CP12) in Burgess Hill and Mid Sussex from £109. Gas Safe registered, a digital certificate, and we arrange tenant access.",
    lead: "A landlord gas safety certificate (CP12) from JDH Gas starts at £109. By law, every gas appliance and flue you provide in a rented home must be checked every 12 months by a Gas Safe registered engineer. We do the check across Burgess Hill and Mid Sussex, arrange access with your tenants, and email you the certificate.",
    image: "/images/work/cp12-worcester-check.jpg",
    imageAlt: "A JDH Gas Services engineer from Burgess Hill checking the controls on a Worcester boiler, with a gas hob below and the JDH Gas Safe mat on the worktop",
    // Portrait photo: keep the engineer and the boiler controls in the landscape crop.
    imagePosition: "50% 20%",
    serviceType: "Gas Safety Certificate (CP12)",
    glance: [
      { label: "Price", value: "From £109" },
      { label: "Tenant access", value: "We arrange it for you" },
      { label: "Certificate", value: "Digital, by email" },
      { label: "Gas Safe registered", value: "No. 977838" },
    ],
    blocks: [
      {
        heading: "What we check on a CP12",
        body: "Every gas appliance and flue you provide, and the pipework that feeds them. This is what that covers in a typical rented home.",
        bullets: [
          "We test the gas installation for leaks with a tightness test, so you know the pipework is sound.",
          "We check each gas appliance you provide, such as the boiler, hob or cooker, is working safely at the right gas pressure or gas rate.",
          "We check every flue runs and ends safely, and test that fumes clear properly, so they leave the property instead of coming back into the room.",
          "We check each appliance has the air supply and ventilation it needs to burn safely.",
          "We test the safety devices that shut the gas off if something goes wrong.",
          "If something fails, we explain what it means and give you a quote to put it right. If an appliance is dangerous, the Gas Safe rules mean we have to make it safe there and then, and we tell you and your tenant why.",
          "When the check is done, we email you the certificate. It lists every appliance checked, the results, and anything that needs action.",
        ],
      },
      {
        heading: "Tenant access, sorted",
        body: "Send us the address and your tenant's contact details, and we agree a time with them directly, so you don't need to be there. If the property is managed by a letting agent, we can work with the agent instead. If we can't get in, we let you know straight away.",
      },
      {
        heading: "The price",
        body: "From £109. The price depends on how many gas appliances the property has, so tell us that when you get in touch and we confirm the price before we book you in. We don't check gas fires, so please tell us if the property has one.",
      },
      {
        heading: "Renew early, keep your date",
        body: "The check can be done up to two months before your current certificate runs out and still keep the same expiry date, so you lose nothing by booking early. We send a reminder when your next one is due.",
      },
    ],
    evidence: {
      heading: "What the law asks of landlords",
      body: "These duties come from the Gas Safety (Installation and Use) Regulations 1998. Each point links to where the Health and Safety Executive (HSE) sets it out.",
      points: [
        {
          text: "Every gas appliance and flue you provide needs a safety check every 12 months by a Gas Safe registered engineer.",
          source: { label: "HSE: what needs a gas safety check", href: "https://www.hse.gov.uk/gas/landlords/safetycheckswhat.htm" },
        },
        {
          text: "Existing tenants must get a copy of the record within 28 days of the check, and new tenants before they move in. An emailed copy is fine if the tenant agrees, but they can ask for paper.",
          source: { label: "HSE: gas safety records", href: "https://www.hse.gov.uk/gas/landlords/gassaferecord.htm" },
        },
        {
          text: "Keep each record for at least two years. A check done up to two months early keeps the original deadline.",
          source: { label: "HSE: gas safety records", href: "https://www.hse.gov.uk/gas/landlords/gassaferecord.htm" },
        },
        {
          text: "Appliances your tenant owns are their responsibility, but the pipework that feeds them is still yours.",
          source: { label: "HSE: what needs a gas safety check", href: "https://www.hse.gov.uk/gas/landlords/safetycheckswhat.htm" },
        },
        {
          text: "If a tenant won't give access, you must not force entry. HSE expects repeated, recorded attempts: a notice left at the property, a letter explaining the check, and copies of your correspondence.",
          source: { label: "HSE: dealing with tenants", href: "https://www.hse.gov.uk/gas/landlords/dealing.htm" },
        },
        {
          text: "Breaking the rules is a criminal offence. In the Crown Court, the maximum penalty is imprisonment, an unlimited fine, or both.",
          source: { label: "HSE: landlords' duties (INDG285)", href: "https://books.hse.gov.uk/gempdf/indg285.pdf" },
        },
        {
          text: "Section 21 'no fault' evictions ended in England on 1 May 2026, so older advice linking the gas certificate to a section 21 notice is out of date. The yearly check itself has not changed.",
          source: { label: "GOV.UK: Renters' Rights Act roadmap", href: "https://www.gov.uk/government/publications/renters-rights-act-2025-implementation-roadmap/implementing-the-renters-rights-act-2025-our-roadmap-for-reforming-the-private-rented-sector" },
        },
      ],
    },
    // Word-for-word Google reviews that mention a gas safety certificate.
    // Towns confirmed by Jamie (owner-reply sign-offs, and in chat 11 Dec 2026
    // for Susana Lourenço); see seo/review-locations.md.
    serviceReviews: {
      heading: "What customers say about our gas safety checks",
      items: [
        {
          name: "Jeff Brockett",
          town: "Burgess Hill",
          text: "Jamie did boiler service and gas certificate.\nEfficient and thorough with the service and explained everything well. Jamie is very well mannered and I am more than happy to recommend.",
        },
        {
          name: "Eros Negri",
          town: "Hove",
          text: "Fantastic service from Jamie! Communication was clear from the start, he arrived on time, and was professional, clean, and tidy throughout. He carefully explained everything and carried out the gas hob swap as well as a gas safety certificate efficiently. Highly skilled and reliable - couldn't recommend him more.",
        },
        {
          name: "Susana Lourenço",
          town: "Ardingly",
          text: "Really happy with the service!  Jamie was friendly, professional and approachable, with great communication throughout. He carried out the annual gas safety check and boiler service thoroughly and efficiently, taking the time to explain everything clearly. Would highly recommend",
        },
      ],
    },
    faqs: [
      { q: "How much is a landlord gas safety certificate?", a: "From £109. The price depends on how many gas appliances the property has. Tell us that when you get in touch and we confirm the price before we book you in." },
      { q: "Do you arrange access with my tenants?", a: "Yes. We contact your tenants, or your letting agent, and agree a time that suits them, so you don't need to be at the property." },
      { q: "What is a CP12?", a: "A CP12 is the Landlord Gas Safety Certificate, also called a landlord gas safety record. By law, landlords must have every gas appliance and flue they provide in a rented home checked every 12 months by a Gas Safe registered engineer." },
      { q: "How long is a gas safety certificate valid?", a: "12 months. You can have the next check done up to two months early and keep the same expiry date, so booking early costs you nothing." },
      { q: "When do my tenants need a copy?", a: "Existing tenants within 28 days of the check, and new tenants before they move in. You can email it if the tenant agrees, but they can ask for a paper copy." },
      { q: "What happens if an appliance fails?", a: "We explain what's wrong and give you a quote to put it right. If an appliance is dangerous, we have to make it safe there and then, which can mean turning it off, and we tell you and your tenant why." },
      { q: "What if my tenant won't let you in?", a: "We let you know straight away. You must not force entry. HSE expects landlords to keep trying and keep a record: a notice at the property, a letter explaining the check, and copies of your messages." },
      { q: "Do you check gas fires?", a: "No, we don't work on gas fires. If the property has one, please tell us before booking, because the fire also needs checking each year by an engineer qualified to work on gas fires." },
      { q: "Do homeowners need a gas safety certificate?", a: "No. A CP12 is a legal requirement only for landlords. Homeowners don't need one, but a yearly gas safety check or boiler service is still well worth having." },
    ],
    sources: [
      { label: "HSE: landlords' responsibility for gas safety", href: "https://www.hse.gov.uk/gas/landlords/index.htm" },
      { label: "HSE: what needs a gas safety check", href: "https://www.hse.gov.uk/gas/landlords/safetycheckswhat.htm" },
      { label: "HSE: gas safety check records", href: "https://www.hse.gov.uk/gas/landlords/gassaferecord.htm" },
      { label: "HSE: dealing with tenants", href: "https://www.hse.gov.uk/gas/landlords/dealing.htm" },
      { label: "HSE: a guide to landlords' duties (INDG285)", href: "https://books.hse.gov.uk/gempdf/indg285.pdf" },
      { label: "GOV.UK: implementing the Renters' Rights Act 2025", href: "https://www.gov.uk/government/publications/renters-rights-act-2025-implementation-roadmap/implementing-the-renters-rights-act-2025-our-roadmap-for-reforming-the-private-rented-sector" },
    ],
    reviewed: "Checked by Jamie Hannah, Gas Safe registered engineer (No. 977838), December 2026.",
  },
  {
    slug: "boiler-repairs",
    navTitle: "Heating system repairs",
    eyebrow: "Heating system & boiler repairs",
    h1: "Heating system & boiler repairs in Burgess Hill",
    metaTitle: "Boiler Repair in Burgess Hill | JDH Gas Services",
    metaDescription:
      "Boiler and heating repairs in Burgess Hill from Gas Safe registered experts. No heating, no hot water, leaks, pressure loss or fault codes, on all major makes.",
    lead: "If your boiler's stopped, your heating's gone cold or you've lost hot water, we carry out fast, reliable repairs on boilers and full heating systems, on every major make. Tell us what's happening (a photo of the boiler and any fault code helps) and we'll get you booked in quickly and give you an honest answer on what it needs.",
    image: "/images/work/analyser-worcester.jpg",
    imageAlt: "A JDH Gas Services engineer from Burgess Hill diagnosing a boiler fault with a flue gas analyser",
    serviceType: "Heating System & Boiler Repair",
    blocks: [
      {
        heading: "Common problems we fix",
        bullets: [
          "No hot water or heating",
          "Boiler losing pressure or leaking",
          "Boiler showing a fault code or locking out",
          "Radiators cold at the bottom or not heating up",
          "Strange noises like banging, gurgling or whistling",
          "Pilot light or ignition problems",
        ],
      },
      {
        heading: "Repair or replace? We'll tell you straight",
        body: "Not every fault is worth fixing on an old boiler, and not every old boiler needs replacing. We'll give you honest advice on whether a repair makes sense or whether your money is better spent elsewhere. No pressure, no upsell.",
      },
      {
        heading: "Response times",
        body: "We work Monday to Saturday (8am to 6pm on weekdays, 8am to 2pm on Saturdays) and prioritise breakdowns where we can, often getting to you the same or next day. We'll always be upfront about when we can get there.",
      },
    ],
    faqs: [
      { q: "Why won't my boiler fire up?", a: "Common causes are low pressure, a tripped lockout/fault code, a frozen condensate pipe in winter, or a faulty component like the ignition or fan. Send us the make and any fault code and we'll know where to start." },
      { q: "Why is my boiler losing pressure?", a: "Usually a small leak somewhere in the system or a failed expansion vessel. If you're topping it up often, it's worth getting looked at before it causes bigger problems." },
      { q: "Should I repair or replace my boiler?", a: "It depends on the boiler's age, the fault and the repair cost. As a rough guide, if a boiler is over ~12 years old and facing an expensive repair, replacement is often the better value, but we'll give you honest advice for your situation." },
      { q: "Do you repair all makes of boiler?", a: "Yes. We work on all the major makes including Worcester Bosch, Vaillant, Ideal, Baxi, Bosch and Glow-worm." },
    ],
    // Repair-only reviews (word for word) so this page reads as the repairs
    // page, not a second servicing page (Search Console, Dec 2026: phone
    // searches for "boiler service burgess hill" were being shown this page).
    serviceReviews: {
      heading: "What customers say about our repairs",
      items: [
        {
          name: "Mortimer Mouse",
          text: "Jamie arranged to fix my boiler very promptly. He arranged the part needed before arriving and diagnosed the problem efficiently and conscientiously. He also spotted another issue that hadn't been noticed by other engineers and remediated. Would thoroughly recommend Jamie for all boiler engineering work.",
        },
        {
          name: "Philippe Grevoz",
          town: "Hassocks",
          text: "A very committed and determined engineer. The issue with my boiler was complex and new to him but instead of giving up or handing the problem over to someone else he studied and tested things until it was fixed!",
        },
        {
          name: "Ellie Naicker",
          text: "Outstanding service from Jamie! He came out to look at my boiler, arrived promptly and was extremely helpful. Ordered the part and came back not even a day later to fit. Definitely would recommend to anyone — thank you so much again!",
        },
        {
          name: "susan swinney",
          text: "Jamie was so polite and professional. He fixed the leak in our boiler and left the job spotlessly clean.  He kept us informed of when he would be coming.  No hesitation in recommending Jamie for any boiler work",
        },
        {
          name: "Rachel Halliday",
          town: "Burgess Hill",
          text: "Can’t fault Jamie what so ever. What a lovely guy. He has completed a fault and a service on my boiler on different occasions. Easy to book in, turns up promptly with a message prior to say he is on his way.\nLeaves the place clean and tidy once finished. Highly recommend",
        },
      ],
    },
  },
  {
    slug: "boiler-heating-installation",
    navTitle: "Boiler & heating installation",
    eyebrow: "Boiler & heating installation",
    h1: "Boiler & heating installation in Burgess Hill",
    metaTitle: "Boiler Installation in Burgess Hill | JDH Gas Services",
    metaDescription:
      "Boiler and heating installation in Burgess Hill by Gas Safe registered JDH Gas Services. Honest advice, a clear fixed quote and a careful, tidy install.",
    lead: "From a like-for-like boiler swap to a full new heating system, fitted properly. We specialise in Glow-worm, Vaillant, Ideal and Worcester Bosch, and we'll help you choose the right boiler for your home and budget, with honest advice and a clear, fixed quote before any work starts.",
    image: "/images/work/ideal-install.jpg",
    imageAlt: "A new boiler installed by JDH Gas Services of Burgess Hill",
    serviceType: "Boiler Installation",
    blocks: [
      {
        heading: "What a new installation includes",
        body: "Done properly, to current regulations, with no shortcuts.",
        bullets: [
          "Advice on the right boiler for your home and budget",
          "Supply and fit (Glow-worm, Vaillant, Ideal, Worcester Bosch)",
          "Safe removal and disposal of your old boiler",
          "A chemical flush and system inhibitor",
          "New controls, filter and any pipework needed",
          "Commissioning, safety checks and Gas Safe registration",
        ],
      },
      {
        heading: "Repair or replace? We'll tell you straight",
        body: "Not every old boiler needs replacing. If yours can be repaired and it's worth it, we'll say so, rather than sell you one you don't need. And if a new boiler is the better value, we'll recommend what suits your home, not the priciest option. We fit all the major makes, including Vaillant.",
      },
      {
        heading: "A clear quote, and a warranty that stays valid",
        body: "No surprises. After a quick visit or a few photos, you get a written, fixed quote covering the boiler, parts and labour. And because we're Gas Safe registered, we register every installation, so your manufacturer's warranty stays valid.",
      },
    ],
    faqs: [
      { q: "How much does a new boiler cost?", a: "It depends on the boiler and your home, so we give every customer a clear, fixed quote first, with no obligation. Send us a few photos or book a quick visit and we'll price it up properly." },
      { q: "How long does a boiler installation take?", a: "A straightforward combi swap is usually a day. A bigger job, like moving the boiler or upgrading the system, can take two to three. We'll always tell you what to expect up front." },
      { q: "Do you do like-for-like boiler swaps?", a: "Yes. If you're happy with where your boiler is and just want it replaced with a similar model, a like-for-like swap is usually the quickest and most cost-effective option, often done in a day. We'll tell you if a different setup would suit you better." },
      { q: "Which boiler should I get?", a: "It depends on your home and how you use hot water. Combis suit smaller homes with one bathroom; system boilers suit larger homes with higher demand. We'll recommend what genuinely fits, not the priciest option." },
      { q: "Which boiler brands do you install?", a: "We specialise in Glow-worm, Vaillant, Ideal and Worcester Bosch boilers. They're reliable, well-supported and come with strong manufacturer warranties. If you've got a preference, just ask." },
      { q: "Do you remove the old boiler?", a: "Yes. We safely disconnect, remove and dispose of your old boiler as part of the job, and leave everything clean and tidy." },
      { q: "Will my new boiler be under warranty?", a: "Yes. New boilers come with a manufacturer's warranty, and because we're Gas Safe registered we register the installation so your warranty stays valid. You'll get all the paperwork." },
    ],
  },
  {
    slug: "gas-appliances",
    navTitle: "Gas hob installs",
    eyebrow: "Gas hob & cooker installation",
    h1: "Gas hob & cooker installation in Burgess Hill",
    metaTitle: "Gas Hob & Cooker Fitting Burgess Hill | JDH Gas",
    metaDescription:
      "Gas hob and cooker fitting in Burgess Hill by Gas Safe registered JDH Gas Services. Safe connection, tightness testing and removal of your old appliance.",
    lead: "By law, gas hobs and cookers must be installed by a Gas Safe registered engineer. We fit new gas hobs and cookers, safely remove old ones, and tightness-test the connection so you know it's safe to use. Happy to fit an appliance you've already bought. Just send us the details.",
    image: "/images/work/gas-hob.jpg",
    imageAlt: "A newly installed gas hob, safety-checked and tested by JDH Gas Services of Burgess Hill",
    serviceType: "Gas Appliance Installation",
    blocks: [
      {
        heading: "What we do",
        bullets: [
          "Install new gas hobs and cookers",
          "Safely disconnect and remove old appliances",
          "Check and update the gas connection and isolation",
          "Tightness-test and confirm safe operation",
          "Leave everything clean and ready to use",
        ],
      },
      {
        heading: "Bought your own appliance?",
        body: "No problem. If you've ordered a new hob or cooker, we can fit it for you. Send us the make and model and a photo of where it's going, and we'll let you know what's involved.",
      },
    ],
    faqs: [
      { q: "Do I need a Gas Safe engineer to fit a gas hob?", a: "Yes, it's a legal requirement that any gas appliance is installed by a Gas Safe registered engineer. Fitting one yourself or using an unregistered installer is unsafe and illegal." },
      { q: "Can you fit a gas hob I've already bought?", a: "Absolutely. Send us the make and model and a photo of the space, and we'll confirm what's needed and give you a price." },
      { q: "Do you remove the old appliance?", a: "Yes. We'll safely disconnect and remove your old hob or cooker as part of the job." },
    ],
  },
];

export function getService(slug: string) {
  return SERVICE_CONTENT.find((s) => s.slug === slug);
}
