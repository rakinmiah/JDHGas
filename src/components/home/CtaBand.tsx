import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";
import { BOOK_HREF } from "@/lib/booking";

export function CtaBand({ showBook = false }: { showBook?: boolean } = {}) {
  return (
    <section className="bg-ink text-inverse" aria-labelledby="cta-h">
      <div className="container-page py-16 text-center md:py-20">
        <h2 id="cta-h" className="font-display text-3xl font-bold text-inverse md:text-4xl">
          Ready to book? Tell us about the job.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-inverse/80">
          Call or WhatsApp us and we&apos;ll get back to you quickly with honest advice and a clear
          price.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {showBook && (
            <a href={BOOK_HREF} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-action px-5 text-base font-bold text-navy transition-colors hover:bg-action-hover">
              Book a boiler service online
            </a>
          )}
          <Button href={SITE.phoneHref} aria-label={`Call JDH Gas on ${SITE.phoneDisplay}`}>
            <Phone className="h-5 w-5" aria-hidden /> Call {SITE.phoneDisplay}
          </Button>
          <Button href={SITE.whatsappHref} variant="whatsapp">WhatsApp</Button>
        </div>
        <p className="mt-4 text-sm text-inverse/70">
          Monday to Saturday, across Burgess Hill &amp; Mid Sussex.
        </p>
      </div>
    </section>
  );
}
