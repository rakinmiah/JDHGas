"use client";

import { useEffect, useState } from "react";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

/**
 * Thumb-reach Call / WhatsApp bar, mobile only. Slides up once the visitor has
 * scrolled past the hero, and tucks away again as they reach the closing
 * enquiry section (id="enquiry"), any element marked `data-mobile-bar-stop`
 * (the booking widget, whose own buttons it would cover) or the very bottom
 * of the page, so it never covers the footer. Fixed + transform, so it adds no layout shift. Clicks are
 * picked up by the site-wide GA4 listener (phone_click / whatsapp_click).
 *
 * Shows the live Google rating above the buttons (Jan plan: proof at the point
 * people decide to tap). Rating and count come from the server via props.
 */
export function MobileActionBar({ rating, count }: { rating: string; count: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const enquiry = document.querySelector("#enquiry, [data-mobile-bar-stop]");
      const enquiryClose = enquiry
        ? enquiry.getBoundingClientRect().top < window.innerHeight * 0.85
        : false;
      const nearBottom =
        window.innerHeight + window.scrollY > document.body.offsetHeight - 140;
      setShow(window.scrollY > 480 && !enquiryClose && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-(--z-sticky) border-t border-rule bg-surface px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <p className="mb-2 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-text">
        <span className="flex" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-gas-safe text-gas-safe" />
          ))}
        </span>
        <span>
          {rating} on Google <span className="font-normal text-muted">· {count} reviews</span>
        </span>
      </p>
      <div className="flex gap-2.5">
        <Button
          href={SITE.phoneHref}
          className="flex-1 bg-navy! hover:bg-navy!"
          aria-label={`Call JDH Gas on ${SITE.phoneDisplay}`}
        >
          <Phone className="h-5 w-5" aria-hidden /> Call
        </Button>
        <Button href={SITE.whatsappHref} variant="whatsapp" className="flex-1">
          WhatsApp
        </Button>
      </div>
    </div>
  );
}
