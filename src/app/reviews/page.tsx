import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowRight, Quote, ShieldCheck, MapPin, BadgeCheck, Clock, Sparkles, MessageCircle, Search } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GoogleG, TrustpilotStar } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { GoogleReviewsLink } from "@/components/ui/GoogleReviewsLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { REVIEWS, SITE } from "@/lib/site";
import { GOOGLE_REVIEWS_URL, LEAVE_REVIEW_URL, TRUSTPILOT } from "@/lib/reviews";
import { LOCAL_TOWNS } from "@/lib/local-pages";
import { BOOK_HREF } from "@/lib/booking";
import { getGoogleReviews } from "@/lib/google-reviews";

export const metadata: Metadata = {
  title: "Reviews | JDH Gas Services, Burgess Hill",
  description:
    "Rated 5.0 on Google by customers across Burgess Hill and Mid Sussex. See what they say about our boiler servicing, repairs and gas safety work.",
  alternates: { canonical: "/reviews" },
};

function Stars({ size = "h-4 w-4", className = "" }: { size?: string; className?: string }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size} fill-gas-safe text-gas-safe`} />
      ))}
    </div>
  );
}

/** Initials in brand navy (white on the navy featured card) for a consistent look. */
function Avatar({ initial, inverse = false }: { initial: string; color?: string; inverse?: boolean }) {
  return (
    <span
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${
        inverse ? "bg-white text-ink" : "bg-ink text-white"
      }`}
      aria-hidden
    >
      {initial}
    </span>
  );
}

const TRUST = [
  { icon: ShieldCheck, text: `Gas Safe registered · ${SITE.gasSafe}` },
  { icon: BadgeCheck, text: "Reviews verified on Google" },
  { icon: MapPin, text: "Burgess Hill & Mid Sussex" },
];

/**
 * What customers mention most. Each quote is an exact phrase from that
 * customer's Google review in REVIEWS (site.ts): never reword them.
 */
const THEMES = [
  { icon: Clock, title: "On time", quote: "on time, super polite with real professionalism", name: "Josh Cuthbert" },
  { icon: Sparkles, title: "Clean and tidy", quote: "even left everything clean and tidy afterwards", name: "Max" },
  { icon: MessageCircle, title: "Explains everything", quote: "He carefully explained everything", name: "Eros Negri" },
  { icon: Search, title: "Thorough", quote: "He also spotted another issue that hadn't been noticed by other engineers", name: "Mortimer Mouse" },
];

/** Towns with customer-confirmed reviews on their page (see local-pages.ts). */
const REVIEWED_TOWNS = LOCAL_TOWNS.filter((t) => (t.reviews?.length ?? 0) > 0);

/** Jamie's own job photos (no locations claimed). */
const JOBS = [
  { src: "/images/work/area-bosch-open-service.jpg", pos: "50% 60%", caption: "Bosch boiler, opened up for a full service", alt: "A Bosch boiler opened up for a service by JDH Gas Services, with the JDH work mat below" },
  { src: "/images/work/area-ideal-logic-cupboard.jpg", pos: "50% 55%", caption: "Ideal Logic combi, serviced and tidy", alt: "A serviced Ideal Logic boiler in a kitchen cupboard, with the JDH work mat below" },
  { src: "/images/work/area-worcester-kitchen-cupboard.jpg", pos: "50% 50%", caption: "Worcester boiler, checked and tested", alt: "A Worcester boiler in a kitchen cupboard, with the JDH work mat on the worktop" },
  { src: "/images/work/area-glowworm-kitchen.jpg", pos: "50% 55%", caption: "Glow-worm boiler, service complete", alt: "A Glow-worm boiler on a tiled kitchen wall, with the JDH work mat on the worktop" },
];

export default async function ReviewsPage() {
  const { rating, count } = await getGoogleReviews();
  const [featured, ...rest] = REVIEWS;

  return (
    <>
      {/* Hero: dark, rating-led */}
      <section className="relative isolate overflow-hidden bg-ink text-inverse">
        <div className="container-page py-12 md:py-20">
          <Breadcrumbs inverse items={[{ label: "Reviews", href: "/reviews" }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_minmax(320px,420px)] lg:items-center lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-action">Reviews</p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-inverse md:text-6xl">
                Trusted across Mid&nbsp;Sussex
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-inverse/75">
                Homeowners and landlords from Burgess Hill to the coast, in their own words. Every
                review here is copied exactly from Google.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={BOOK_HREF} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-action px-5 text-base font-bold text-navy transition-colors hover:bg-action-hover">
                  Book a boiler service <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Button href={GOOGLE_REVIEWS_URL} variant="ghostInverse">
                  Read all on Google
                </Button>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04]">
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="block p-8 text-inverse">
                <span className="flex items-center gap-2 text-sm font-semibold text-inverse/80">
                  <GoogleG className="h-5 w-5" /> Google reviews
                </span>
                <span className="mt-5 block font-display text-7xl font-extrabold leading-none tracking-tight md:text-8xl">
                  {rating}
                </span>
                <Stars size="h-6 w-6" className="mt-4" />
                <span className="mt-3 block text-inverse/75">
                  From <span className="font-semibold text-inverse">{count} reviews</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={TRUSTPILOT.url}
                target="_blank"
                rel="noopener"
                className="group flex items-center justify-between gap-4 border-t border-white/10 px-8 py-5 text-inverse transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex items-center gap-3">
                  <TrustpilotStar className="h-6 w-6 shrink-0" />
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-[#00B67A]">{TRUSTPILOT.label} on Trustpilot</span>
                    <span className="text-xs text-inverse/65">
                      {TRUSTPILOT.score} from {TRUSTPILOT.count} reviews
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-inverse/75">
            {TRUST.map((t) => (
              <li key={t.text} className="flex items-center gap-2">
                <t.icon className="h-4 w-4 shrink-0 text-action" aria-hidden />
                {t.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What customers mention most */}
      <section className="section bg-surface" aria-labelledby="themes-h">
        <div className="container-page">
          <p className="eyebrow">In their words</p>
          <h2 id="themes-h" className="mt-2 font-display text-2xl font-bold md:text-3xl">
            What customers mention most
          </h2>
          {/* Swipe row on phones; joined grid from sm up */}
          <ul className="relative -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-[var(--radius-lg)] sm:border sm:border-border-subtle sm:bg-border-subtle sm:px-0 sm:pb-0 lg:grid-cols-4">
            {THEMES.map((t) => (
              <li
                key={t.title}
                className="flex w-[78%] shrink-0 snap-start flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-7 sm:w-auto sm:rounded-none sm:border-0"
              >
                <figure className="flex h-full flex-col">
                  <t.icon className="h-6 w-6 text-action-text" aria-hidden />
                  <p className="mt-5 font-display text-xl font-bold text-ink">{t.title}</p>
                  <blockquote className="mt-3 leading-relaxed text-muted">&ldquo;&hellip;{t.quote}&hellip;&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-5 text-sm font-semibold text-ink">{t.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured review + masonry */}
      <section className="section bg-sunken">
        <div className="container-page">
          {/* Featured */}
          <Reveal
            as="figure"
            className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink p-8 text-inverse md:p-14"
          >
            <Quote className="absolute right-8 top-8 hidden h-20 w-20 text-action/25 md:block" aria-hidden />
            <Stars size="h-5 w-5" />
            <span className="sr-only">Rated 5 out of 5.</span>
            <blockquote className="relative mt-6 max-w-4xl font-display text-2xl font-semibold leading-snug text-inverse md:text-4xl">
              &ldquo;{featured.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Avatar initial={featured.initial} inverse />
              <span>
                <span className="block text-sm font-semibold text-inverse">{featured.name}</span>
                <span className="flex items-center gap-1.5 text-xs text-inverse/65">
                  <GoogleG className="h-3.5 w-3.5" /> {featured.source} · {featured.date}
                </span>
              </span>
            </figcaption>
          </Reveal>

          <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold md:text-3xl">More from our customers</h2>
            <GoogleReviewsLink />
          </div>

          {/* Masonry */}
          <div className="mt-8 [column-gap:1.5rem] sm:columns-2 lg:columns-3">
            {rest.map((r, i) => (
              <Reveal
                key={r.name}
                delay={(i % 3) * 0.05}
                className="mb-6 break-inside-avoid rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-7"
              >
                <figure>
                  <Stars />
                  <span className="sr-only">Rated 5 out of 5.</span>
                  <blockquote className="mt-5 text-[1.0625rem] leading-relaxed text-text">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Avatar initial={r.initial} />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{r.name}</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted">
                        <GoogleG className="h-3.5 w-3.5" /> {r.source} · {r.date}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-muted">
            Worked with us recently?{" "}
            <a href={LEAVE_REVIEW_URL} target="_blank" rel="noopener" className="font-semibold text-primary underline underline-offset-4">
              Leave us a review
            </a>
            <span className="sr-only"> (opens in a new tab)</span>
          </p>
        </div>
      </section>

      {/* Recent jobs: Jamie's own photos (mats show the 01444 number) */}
      <section className="section bg-surface" aria-labelledby="jobs-h">
        <div className="container-page">
          <p className="eyebrow">Our work</p>
          <h2 id="jobs-h" className="mt-2 font-display text-2xl font-bold md:text-3xl">Recent jobs</h2>
          <p className="mt-2 max-w-xl text-muted">
            Serviced, tested and left tidy. Every one of these is our own work, not a stock photo.{" "}
            <Link href="/recent-work" className="font-semibold text-ink underline decoration-action underline-offset-4 hover:decoration-2">
              See all our recent work
            </Link>
          </p>
          <ul className="relative -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {JOBS.map((j) => (
              <li key={j.src} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-sunken">
                    <Image
                      src={j.src}
                      alt={j.alt}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 78vw"
                      className="object-cover"
                      style={{ objectPosition: j.pos }}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm font-semibold text-ink">{j.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews by area */}
      <section className="section bg-sunken" aria-labelledby="areas-reviews-h">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Near you</p>
              <h2 id="areas-reviews-h" className="mt-2 font-display text-2xl font-bold md:text-3xl">
                Reviews from your area
              </h2>
              <p className="mt-2 max-w-xl text-muted">
                Customers across Mid Sussex and the coast. Pick your town to read reviews from your neighbours.
              </p>
            </div>
            <Link href="/areas" className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4">
              All areas we cover <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWED_TOWNS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/${t.slug}#local-reviews-h`}
                  className="group flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-border-subtle bg-surface px-5 py-4 transition-colors hover:border-ink"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <span>
                      <span className="block font-semibold text-ink">{t.name}</span>
                      <span className="text-xs text-muted">
                        {t.reviews!.length} {t.reviews!.length === 1 ? "review" : "reviews"}
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand showBook />
    </>
  );
}
