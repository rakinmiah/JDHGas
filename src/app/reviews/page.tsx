import type { Metadata } from "next";
import Link from "next/link";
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
    "What Burgess Hill & Mid Sussex customers say about JDH Gas Services: 5.0 stars on Google. Honest, thorough, Gas Safe registered work.",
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

function Avatar({ initial, color }: { initial: string; color: string }) {
  return (
    <span
      style={{ backgroundColor: color }}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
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

export default async function ReviewsPage() {
  const { rating, count } = await getGoogleReviews();
  const [featured, ...rest] = REVIEWS;

  return (
    <>
      {/* Hero — copy + ink rating panel */}
      <section className="border-b border-border-subtle bg-sunken">
        <div className="container-page py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Reviews", href: "/reviews" }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_minmax(300px,400px)] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow">Reviews</p>
              <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                What our customers say
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                We&apos;re proud of the work we do for homeowners and landlords across Burgess Hill and
                Mid Sussex. Here are some of the {count} reviews left on our Google profile.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={BOOK_HREF}>
                  Book a boiler service <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
                <Button href={GOOGLE_REVIEWS_URL} variant="secondary">
                  Read all on Google
                </Button>
              </div>
            </div>

            {/* One rating panel: Google first, Trustpilot underneath */}
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink text-inverse shadow-[var(--shadow-md)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/25 blur-3xl"
              />
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="relative block p-7 text-inverse">
                <span className="flex items-center gap-2">
                  <GoogleG className="h-5 w-5" />
                  <span className="font-display text-sm font-bold">Google reviews</span>
                </span>
                <span className="mt-4 flex items-end gap-4">
                  <span className="font-display text-6xl font-extrabold leading-none">{rating}</span>
                  <span className="pb-1">
                    <Stars size="h-5 w-5" />
                    <span className="mt-1.5 block text-sm text-inverse/80">
                      Based on <span className="font-semibold text-inverse">{count} reviews</span>
                    </span>
                  </span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={TRUSTPILOT.url}
                target="_blank"
                rel="noopener"
                className="group relative flex items-center justify-between gap-4 border-t border-white/10 px-7 py-5 text-inverse transition-colors hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <TrustpilotStar className="h-6 w-6 shrink-0" />
                  <span className="text-sm">
                    <span className="font-semibold text-[#00B67A]">{TRUSTPILOT.label}</span> on Trustpilot
                    <span className="text-inverse/70"> · {TRUSTPILOT.score} from {TRUSTPILOT.count} reviews</span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          {/* trust strip */}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border-subtle pt-6 text-sm font-medium text-text">
            {TRUST.map((t) => (
              <li key={t.text} className="flex items-center gap-2">
                <t.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden />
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
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {THEMES.map((t, i) => (
              <Reveal
                key={t.title}
                delay={i * 0.05}
                as="figure"
                className="flex flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-sunken p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <t.icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-ink">{t.title}</p>
                <blockquote className="mt-2 leading-relaxed text-text">&ldquo;&hellip;{t.quote}&hellip;&rdquo;</blockquote>
                <figcaption className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {t.name} · Google review
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured review + masonry */}
      <section className="section bg-sunken">
        <div className="container-page">
          {/* Featured */}
          <Reveal
            as="figure"
            className="relative overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-8 md:p-10"
          >
            <Quote className="absolute right-6 top-6 h-12 w-12 text-primary/15" aria-hidden />
            <Stars size="h-5 w-5" />
            <span className="sr-only">Rated 5 out of 5.</span>
            <blockquote className="relative mt-5 max-w-3xl font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">
              &ldquo;{featured.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Avatar initial={featured.initial} color={featured.color} />
              <span>
                <span className="block text-sm font-semibold text-ink">{featured.name}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <GoogleG className="h-3.5 w-3.5" /> {featured.source} · {featured.date}
                </span>
              </span>
            </figcaption>
            <GoogleReviewsLink className="mt-6" />
          </Reveal>

          {/* Masonry */}
          <div className="mt-6 [column-gap:1.5rem] sm:columns-2 lg:columns-3">
            {rest.map((r, i) => (
              <Reveal
                key={r.name}
                delay={(i % 3) * 0.05}
                className="mb-6 break-inside-avoid rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-sm)]"
              >
                <figure>
                  <div className="flex items-center justify-between">
                    <Stars />
                    <GoogleG className="h-5 w-5" aria-hidden />
                  </div>
                  <span className="sr-only">Rated 5 out of 5.</span>
                  <blockquote className="mt-4 leading-relaxed text-text">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Avatar initial={r.initial} color={r.color} />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{r.name}</span>
                      <span className="text-xs text-muted">
                        {r.source} · {r.date}
                      </span>
                    </span>
                  </figcaption>
                  <GoogleReviewsLink className="mt-4" />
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

      {/* Reviews by area */}
      <section className="section bg-surface" aria-labelledby="areas-reviews-h">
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
                  className="group flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-border-subtle bg-surface px-5 py-4 shadow-[var(--shadow-sm)] transition-[border-color,box-shadow] hover:border-primary hover:shadow-[var(--shadow-md)]"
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
