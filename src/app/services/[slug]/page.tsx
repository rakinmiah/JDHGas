import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarCheck, ExternalLink, MapPin, Phone, Star, Flame, ClipboardCheck, Wrench, CookingPot, Hammer, Cog, Volume2, Timer, Thermometer, RotateCcw, TrendingUp, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceStepList } from "@/components/sections/ServiceStepList";
import { Reviews } from "@/components/home/Reviews";
import { ContactSection } from "@/components/home/ContactSection";
import { CoverageMap } from "@/components/home/CoverageMap";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_CONTENT, getService } from "@/lib/services-content";
import { HELP_PAGES } from "@/lib/help-content";
import { LOCAL_TOWNS } from "@/lib/local-pages";
import { ServiceAreaPersonalizer } from "@/components/personalization/AreaPersonalization";
import { SITE, OG_IMAGE, TWITTER_IMAGE } from "@/lib/site";
import { BOOK_HREF, BOOKING_LIVE } from "@/lib/booking";
import { getGoogleReviews } from "@/lib/google-reviews";
import { GOOGLE_REVIEWS_URL } from "@/lib/reviews";

/** Burgess Hill (the homepage owns it) + every live town page, so the
 *  service pages pass link weight to the towns and back (internal-linking
 *  pass, Dec 2026 plan). Held towns like Lancing have no page, so no chip. */
const AREAS: { name: string; href: string }[] = [
  { name: "Burgess Hill", href: "/" },
  ...LOCAL_TOWNS.map((t) => ({ name: t.name, href: `/${t.slug}` })),
];

/** Icons a service block's cards can reference by name. */
const CARD_ICONS: Record<string, LucideIcon> = { Volume2, Timer, Thermometer, RotateCcw, TrendingUp, Flame, Cog, CalendarCheck, ClipboardCheck, Wrench };

const ICON_BY_SLUG: Record<string, LucideIcon> = {
  "boiler-servicing": Flame,
  "boiler-strip-down-service": Cog,
  "gas-safety-certificate": ClipboardCheck,
  "boiler-repairs": Wrench,
  "boiler-heating-installation": Hammer,
  "gas-appliances": CookingPot,
};

function firstSentence(text: string) {
  return text.split(". ")[0].replace(/\.*$/, "") + ".";
}

export function generateStaticParams() {
  return SERVICE_CONTENT.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `${SITE.url}/services/${s.slug}`, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: [TWITTER_IMAGE] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: s.serviceType,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: AREAS.map((a) => a.name),
    description: s.metaDescription,
    ...(s.priceFrom != null && {
      offers: {
        "@type": "Offer",
        priceCurrency: "GBP",
        priceSpecification: { "@type": "PriceSpecification", minPrice: s.priceFrom, priceCurrency: "GBP" },
      },
    }),
  };

  // Pages with their own evidence, warranty and review sections (boiler
  // servicing, Dec 2026) run a fixed section order with its own P2 rhythm.
  const rich = Boolean(s.evidence || s.warranty || s.serviceReviews);
  const googleData = rich ? await getGoogleReviews() : null;
  const canBook = s.slug === "boiler-servicing" && BOOKING_LIVE;

  const others = SERVICE_CONTENT.filter((o) => o.slug !== s.slug);
  const listBlock = s.blocks.find((b) => b.bullets && b.bullets.length);
  const cardBlocks = s.blocks.filter((b) => b.cards?.length);
  const proseBlocks = s.blocks.filter((b) => !b.bullets?.length && !b.cards?.length);

  // P2 rhythm: the main block is bg-surface, then every section below takes the
  // next tone in turn, so optional sections can come and go without two greys
  // (or two whites) touching. Called in render order, only for sections shown.
  const shown = [
    s.slug === "boiler-repairs" && "help",
    ...cardBlocks.map((_, i) => `card${i}`),
    s.evidence && "evidence",
    s.warranty && "warranty",
    s.serviceReviews && googleData && "svcReviews",
    "areas",
    !rich && "reviews",
    "others",
    "faq",
    s.sources && "sources",
  ].filter(Boolean) as string[];
  const toneOf = (key: string): "sunken" | "surface" => (shown.indexOf(key) % 2 === 0 ? "sunken" : "surface");
  const BG = { sunken: "bg-sunken", surface: "bg-surface" } as const;
  const lastTone = toneOf(shown[shown.length - 1]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Localises the hero headline to the town a visitor came from (client-only,
          SEO-safe — search engines always see the default Burgess Hill page). */}
      <ServiceAreaPersonalizer />

      <PageHero
        eyebrow={s.eyebrow}
        title={s.h1}
        intro={s.lead}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.navTitle, href: `/services/${s.slug}` }]}
        image={s.image}
        imageAlt={s.imageAlt}
        imagePosition={s.imagePosition}
        // Repair visitors are the site's best converters and WhatsApp is the
        // top lead channel, so it leads on this page (GA4, Aug 2026 panel).
        // Boiler servicing is the one job bookable online, so booking leads there.
        primaryCta={s.slug === "boiler-repairs" ? "whatsapp" : canBook ? "book" : "call"}
      />

      {/* Sticky context column + numbered scrolling list */}
      <section className="section bg-surface">
        <div className="container-page">
          {s.glance && (
            <dl className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-border-subtle lg:grid-cols-4">
              {s.glance.map((g) => (
                <div key={g.label} className="bg-surface p-5 md:p-6">
                  <dt className="text-sm font-medium text-muted">{g.label}</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-ink md:text-xl">{g.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {listBlock ? (
            <div className="grid gap-10 lg:grid-cols-[minmax(0,38%)_1fr] lg:gap-16">
              {/* Numbered list — first on mobile, right on desktop */}
              <div className="lg:order-2">
                <h2 className="font-display text-xl font-bold">{listBlock.heading}</h2>
                {listBlock.body && (
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{listBlock.body}</p>
                )}
                <ServiceStepList items={listBlock.bullets!} />
              </div>

              {/* Sticky context (the "When to book" text) — second on mobile, left on desktop */}
              <div className="lg:sticky lg:top-28 lg:order-1 lg:self-start">
                <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink p-7 text-inverse shadow-[var(--shadow-md)] md:p-8">
                  <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />
                  <div className="relative">
                    <BrandMark className="h-12 w-12" />
                    {proseBlocks.map((b, i) => (
                      <div key={b.heading} className={i === 0 ? "mt-5" : "mt-6"}>
                        {i === 0 ? (
                          <h2 className="font-display text-2xl font-bold tracking-tight text-inverse md:text-3xl">
                            {b.heading}
                          </h2>
                        ) : (
                          <h3 className="font-display text-lg font-bold text-inverse">{b.heading}</h3>
                        )}
                        {b.body && <p className="mt-3 leading-relaxed text-inverse/80">{b.body}</p>}
                      </div>
                    ))}
                    {canBook && (
                      <Button href={BOOK_HREF} className="mt-7 w-full">
                        <CalendarCheck className="h-5 w-5" aria-hidden /> Book online
                      </Button>
                    )}
                    <Button
                      href={SITE.phoneHref}
                      variant={canBook ? "ghostInverse" : "primary"}
                      className={`w-full ${canBook ? "mt-3" : "mt-7"}`}
                      aria-label={`Call JDH Gas on ${SITE.phoneDisplay}`}
                    >
                      <Phone className="h-5 w-5" aria-hidden /> Call to book
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-12">
              {s.blocks.map((b) => (
                <Reveal as="article" key={b.heading}>
                  <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{b.heading}</h2>
                  {b.body && <p className="mt-3 text-lg leading-relaxed text-muted">{b.body}</p>}
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Repair searches often start as symptom searches, so the repairs page
          crosslinks the help guides (the strategy's conversion pairing). */}
      {s.slug === "boiler-repairs" && (
        <section className={`section ${BG[toneOf("help")]}`} aria-labelledby="help-links-h">
          <div className="container-page">
            <h2 id="help-links-h" className="font-display text-xl font-bold">
              Not sure what&rsquo;s wrong yet?
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">
              Our help guides cover the common faults, what is safe to check
              yourself, and when to call.
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {HELP_PAGES.map((h) => (
                <li key={h.slug}>
                  <Link
                    href={`/help/${h.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-border-strong bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >
                    {h.navTitle}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Card blocks (e.g. "signs you need one") — their own alternating section */}
      {cardBlocks.map((b, bi) => (
        <section key={b.heading} className={`section ${BG[toneOf(`card${bi}`)]}`} aria-labelledby="signs-h">
          <Reveal className="container-page">
            <h2 id="signs-h" className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {b.heading}
            </h2>
            {b.body && (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
            )}
            <ul
              className={`mt-9 grid gap-5 sm:grid-cols-2 ${
                b.cards!.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {b.cards!.map((c) => {
                const Icon = (c.icon && CARD_ICONS[c.icon]) || Cog;
                return (
                  <li
                    key={c.title}
                    className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-[var(--radius-md)] bg-flame/10 text-flame">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.body}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>
      ))}

      {s.evidence && (
        <section className={`section ${BG[toneOf("evidence")]}`} aria-labelledby="evidence-h">
          <Reveal className="container-page">
            <h2 id="evidence-h" className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {s.evidence.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{s.evidence.body}</p>
            <ul className="mt-9 grid gap-5 lg:grid-cols-3">
              {s.evidence.points.map((pt) => (
                <li key={pt.text} className="flex flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)]">
                  <p className="flex-1 leading-relaxed text-ink">{pt.text}</p>
                  <a href={pt.source.href} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-2 hover:underline">
                    Source: {pt.source.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {s.warranty && (
        <section className={`section ${BG[toneOf("warranty")]}`} aria-labelledby="warranty-h">
          <Reveal className="container-page">
            <h2 id="warranty-h" className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              {s.warranty.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{s.warranty.body}</p>
            <ul className="mt-9 divide-y divide-border-subtle border-y border-border-subtle">
              {s.warranty.makes.map((m) => (
                <li key={m.make} className="grid gap-2 py-5 md:grid-cols-[220px_1fr] md:gap-8">
                  <h3 className="font-display text-lg font-bold text-ink">{m.make}</h3>
                  <div>
                    <p className="leading-relaxed text-ink">{m.rule}</p>
                    <a href={m.source.href} target="_blank" rel="noopener" className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-2 hover:underline">
                      {m.source.label}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              Terms differ by model and by when the boiler was fitted, so check your own guarantee paperwork.
            </p>
          </Reveal>
        </section>
      )}

      {s.serviceReviews && googleData && (
        <section className={`section ${BG[toneOf("svcReviews")]}`} aria-labelledby="svc-reviews-h">
          <Reveal className="container-page">
            <p className="eyebrow">Google reviews</p>
            <h2 id="svc-reviews-h" className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
              {s.serviceReviews.heading}
            </h2>
            <p className="mt-4 text-lg text-muted">
              Rated {googleData.rating} out of 5 from{" "}
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-2">
                {googleData.count} Google reviews
              </a>
              .
            </p>
            <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.serviceReviews.items.map((r) => (
                <li key={r.name}>
                  <figure className="flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)]">
                    <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gas-safe text-gas-safe" aria-hidden />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 leading-relaxed text-ink">&ldquo;{r.text}&rdquo;</blockquote>
                    <figcaption className="mt-5 border-t border-border-subtle pt-4 text-sm">
                      <span className="font-semibold text-ink">{r.name}</span>
                      <span className="text-muted">{r.town ? `, ${r.town}` : ""} · Google review</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* Areas we cover — text + chips alongside the live coverage map */}
      <section className={`section ${BG[toneOf("areas")]}`} aria-labelledby="area-h">
        <Reveal className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Service area</p>
            <h2 id="area-h" className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Areas we cover
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              We&apos;re based in Burgess Hill and cover Mid Sussex and down to the coast, including
              these areas.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <li key={a.name}>
                  <Link
                    href={a.href}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-border-subtle bg-surface px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                  >
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative isolate z-0 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-3 shadow-[var(--shadow-sm)]">
            <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-surface/90 px-3 py-1.5 text-xs font-semibold shadow-[var(--shadow-sm)] backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
              Based in Burgess Hill · {SITE.postcodeArea}
            </span>
            <div className="aspect-[420/360]">
              <CoverageMap />
            </div>
          </div>
        </Reveal>
      </section>

      {!rich && <Reviews tone={toneOf("reviews")} />}

      {/* Other services — cards */}
      <section className={`section ${BG[toneOf("others")]}`}>
        <div className="container-page">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Other services</h2>
          <Reveal as="ul" className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => {
              const Icon = ICON_BY_SLUG[o.slug] ?? Flame;
              return (
                <li key={o.slug}>
                  <Link
                    href={`/services/${o.slug}`}
                    className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[var(--shadow-md)]"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-[var(--radius-md)] bg-sunken text-primary">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold">{o.navTitle}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{firstSentence(o.lead)}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      <FaqSection items={[...s.faqs]} tone={toneOf("faq")} />

      {s.sources && (
        <section className={`${BG[toneOf("sources")]} py-10`} aria-labelledby="sources-h">
          <div className="container-page max-w-3xl">
            <h2 id="sources-h" className="font-display text-base font-bold text-ink">Where these facts come from</h2>
            {s.reviewed && <p className="mt-2 text-sm text-muted">{s.reviewed}</p>}
            <ul className="mt-3 space-y-1.5 text-sm">
              {s.sources.map((src) => (
                <li key={src.href}>
                  <a href={src.href} target="_blank" rel="noopener" className="text-muted underline underline-offset-2 hover:text-primary">
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {/* A grey last section would run into the grey contact section: rule it off. */}
      <ContactSection ruled={lastTone === "sunken"} />
    </>
  );
}
