import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Camera, ShieldCheck, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";
import { SITE } from "@/lib/site";
import { BOOK_HREF } from "@/lib/booking";
import { WORK_GROUPS, WORK_PHOTO_COUNT } from "@/lib/recent-work";

export const metadata: Metadata = {
  title: "Recent Work | JDH Gas Services, Burgess Hill",
  description:
    "Photos from our own boiler servicing jobs across Burgess Hill and Mid Sussex: Worcester Bosch, Vaillant, Ideal, Glow-worm and more, serviced and left tidy.",
  alternates: { canonical: "/recent-work" },
};

const FACTS = [
  { icon: Camera, text: `${WORK_PHOTO_COUNT} photos from our own jobs` },
  { icon: Wrench, text: "Every major boiler make" },
  { icon: ShieldCheck, text: `Gas Safe registered · ${SITE.gasSafe}` },
];

export default function RecentWorkPage() {
  return (
    <>
      {/* Hero: dark, like /reviews */}
      <section className="relative isolate overflow-hidden bg-ink text-inverse">
        <div className="container-page py-12 md:py-20">
          <Breadcrumbs inverse items={[{ label: "Recent work", href: "/recent-work" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-action">Recent work</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-inverse md:text-6xl">
              Real jobs, done properly
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-inverse/75">
              Every photo here is from one of our own jobs across Burgess Hill and Mid Sussex: boilers
              serviced, tested and left tidy on all the major makes. No stock photos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={BOOK_HREF}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-action px-5 text-base font-bold text-navy transition-colors hover:bg-action-hover"
              >
                Book a boiler service <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Button href={SITE.phoneHref} variant="ghostInverse">
                Call {SITE.phoneDisplay}
              </Button>
            </div>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-inverse/75">
            {FACTS.map((f) => (
              <li key={f.text} className="flex items-center gap-2">
                <f.icon className="h-4 w-4 shrink-0 text-action" aria-hidden />
                {f.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Groups alternate surface / sunken (P2), closing on the ink CtaBand */}
      {WORK_GROUPS.map((g, gi) => (
        <section
          key={g.id}
          id={g.id}
          aria-labelledby={`${g.id}-h`}
          className={`section ${gi % 2 === 0 ? "bg-surface" : "bg-sunken"}`}
        >
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <div>
                <p className="eyebrow">{String(gi + 1).padStart(2, "0")}</p>
                <h2 id={`${g.id}-h`} className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  {g.title}
                </h2>
                <p className="mt-2 max-w-xl text-muted">{g.intro}</p>
                {gi === 0 && (
                  <p className="mt-2 max-w-xl text-muted">
                    See what&rsquo;s in{" "}
                    <Link href="/services/boiler-servicing" className="font-semibold text-primary underline-offset-4 hover:underline">
                      our boiler service
                    </Link>
                    , or how we handle{" "}
                    <Link href="/services/boiler-repairs" className="font-semibold text-primary underline-offset-4 hover:underline">
                      boiler and heating repairs
                    </Link>
                    .
                  </p>
                )}
              </div>
              <p className="text-sm text-muted">{g.photos.length} photos</p>
            </div>

            <ul className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3">
              {g.photos.map((p) => (
                <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
                  <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface">
                    <Image
                      src={p.src}
                      alt={`${p.caption}, by JDH Gas Services`}
                      width={p.w}
                      height={p.h}
                      sizes="(min-width: 1024px) 380px, 50vw"
                      className="h-auto w-full"
                    />
                    <figcaption className="px-3 py-2.5 text-xs font-semibold leading-snug text-ink sm:px-4 sm:py-3 sm:text-sm">{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand showBook />
    </>
  );
}
