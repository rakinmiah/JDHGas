"use client";

import { ExternalLink } from "lucide-react";
import { BOOKING_EMBED_URL, BOOKING_PAGE_URL } from "@/lib/booking";
import { trackEvent } from "@/lib/analytics";

/**
 * Jamie's ServiceM8 online booking page in an iframe.
 *
 * ServiceM8 does not post resize or step messages (unlike BookLion), so the frame
 * has a fixed height and the booking page scrolls inside it. That also means GA4
 * can no longer see booking steps; confirmed bookings are in ServiceM8.
 */
export function BookingWidget() {
  return (
    <div>
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-white ring-1 ring-white/10">
        <iframe
          src={BOOKING_EMBED_URL}
          title="Book a boiler service with JDH Gas Services"
          // So Apple Pay / Google Pay can be used inside the frame at payment.
          allow="payment"
          className="block h-[780px] w-full border-0 md:h-[820px]"
        />
      </div>
      <p className="mt-4 text-center text-sm text-inverse/70">
        Trouble loading the calendar?{" "}
        <a
          href={BOOKING_PAGE_URL}
          target="_blank"
          rel="noopener"
          onClick={() => trackEvent("booking_open_external")}
          className="inline-flex items-center gap-1 font-semibold text-inverse underline underline-offset-2 hover:text-flame"
        >
          Open it in a new tab <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </p>
    </div>
  );
}
