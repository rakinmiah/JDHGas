import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock, MapPin, ShieldCheck, Star, CalendarCheck, ArrowRight } from "lucide-react";
import { WhatsAppGlyph } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { CoverageMap } from "@/components/home/CoverageMap";
import { SITE } from "@/lib/site";
import { BOOK_HREF } from "@/lib/booking";
import { getGoogleReviews } from "@/lib/google-reviews";

export const metadata: Metadata = {
  title: "Contact | JDH Gas Services, Burgess Hill Gas Engineer",
  description:
    `Call ${SITE.phoneDisplay}, WhatsApp or message Jamie at JDH Gas Services in Burgess Hill for boiler servicing, repairs and gas safety certificates.`,
  alternates: { canonical: "/contact" },
};

const rowCls = "flex items-center gap-3 text-inverse transition-colors hover:text-flame";

export default async function ContactPage() {
  const { rating, count } = await getGoogleReviews();
  return (
    <>
      <section className="border-b border-border-subtle bg-sunken">
        <div className="container-page py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
          <div className="mt-6 grid gap-8 md:grid-cols-[44fr_56fr] md:items-center md:gap-10 lg:gap-14">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Book a job or ask us anything
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                Send a quick enquiry, add a photo of your boiler or appliance if you can, and we&apos;ll
                get back to you with a clear answer or quote. Prefer to talk? Call or WhatsApp us.
              </p>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] ring-1 ring-border-subtle">
              <Image
                src="/images/jdh-van.jpg"
                alt="The JDH Gas Services van, with Jamie's phone number, email and website on the side"
                fill
                preload
                sizes="(max-width: 768px) 92vw, 56vw"
                className="object-cover object-[50%_70%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_minmax(320px,380px)] lg:gap-14">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Send an enquiry</h2>
            <p className="mt-2 max-w-xl text-muted">
              Fill this in and we&apos;ll come back to you with a clear answer or quote. A photo of the
              job helps if you&apos;ve got one.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {/* Online booking (boiler servicing only) */}
            <Link
              href={BOOK_HREF}
              className="group flex items-start gap-4 rounded-[var(--radius-lg)] border border-border-subtle bg-sunken p-5 transition-colors hover:border-primary"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius-md)] bg-surface text-primary shadow-[var(--shadow-sm)]">
                <CalendarCheck className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <span className="block font-display text-base font-semibold text-ink">Booking a boiler service?</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  Skip the form: book online and pick your arrival window.
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Book online
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>

            {/* Ink contact panel */}
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink p-6 text-inverse shadow-[var(--shadow-md)] md:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/25 blur-3xl"
              />
              <div className="relative">
                <h2 className="font-display text-lg font-bold text-inverse">Prefer to talk?</h2>
                <ul className="mt-4 space-y-3.5 text-sm font-medium">
                  <li>
                    <a href={SITE.phoneHref} className={rowCls} aria-label={`Call JDH Gas on ${SITE.phoneDisplay}`}>
                      <Phone className="h-5 w-5 shrink-0 text-flame" aria-hidden />
                      <span>
                        Call <span className="font-bold">{SITE.phoneDisplay}</span>
                      </span>
                    </a>
                    {/* The mobile is the backup line: kept small, under the main number. */}
                    <p className="mt-1 pl-8 text-xs font-normal text-steel">
                      Or try our mobile:{" "}
                      <a
                        href={SITE.mobileHref}
                        className="font-semibold text-inverse/85 transition-colors hover:text-flame"
                        aria-label={`Call the JDH Gas mobile on ${SITE.mobileDisplay}`}
                      >
                        {SITE.mobileDisplay}
                      </a>
                    </p>
                  </li>
                  <li>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener" className={rowCls}>
                      <WhatsAppGlyph className="h-5 w-5 shrink-0" /> WhatsApp us
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE.email}`} className={`${rowCls} break-all`}>
                      <Mail className="h-5 w-5 shrink-0 text-flame" aria-hidden /> {SITE.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-steel">
                    <Clock className="h-5 w-5 shrink-0 text-flame" aria-hidden /> {SITE.hours}
                  </li>
                </ul>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-inverse">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-flame" aria-hidden /> Gas Safe registered · {SITE.gasSafe}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-steel">
                    <span className="flex gap-0.5" aria-hidden>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gas-safe text-gas-safe" />
                      ))}
                    </span>
                    {rating} from {count} Google reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Coverage map */}
            <div className="relative isolate z-0 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-3 shadow-[var(--shadow-sm)]">
              <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-surface/90 px-3 py-1.5 text-xs font-semibold shadow-[var(--shadow-sm)] backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
                Based in Burgess Hill · {SITE.postcodeArea}
              </span>
              <div className="aspect-[420/340]">
                <CoverageMap />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
