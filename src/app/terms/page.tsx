import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/sections/LegalShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions | JDH Gas Services",
  description: "The terms that apply when you book work with JDH Gas Services and when you use this website.",
  // noindex: these pages were consuming brand-SERP sitelink slots that should
  // go to service pages (Aug 2026 data panel). Still linked in the footer, and
  // linked from quotes so customers can read the terms before accepting.
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms" },
};

// Written for JDH Gas Services (Dec 2026). Original wording: not copied from any
// other firm's terms. Consumer rights it relies on: Consumer Rights Act 2015 and
// the Consumer Contracts (Information, Cancellation and Additional Charges)
// Regulations 2013. Not legal advice; worth a check by a solicitor or Trading
// Standards' Business Companion guidance before relying on it in a dispute.
export default function Terms() {
  return (
    <LegalShell title="Terms and Conditions" href="/terms" updated="11 December 2026">
      <p>
        These terms apply to any work you book with JDH Gas Services and to your use of this
        website. Please read them before you accept a quote. By accepting a quote or booking online,
        you agree to them. They don&apos;t affect your legal rights as a consumer.
      </p>

      <h2>1. Who we are</h2>
      <p>
        JDH Gas Services is the trading name of Jamie Hannah, a sole trader based in Burgess Hill,
        West Sussex, and a Gas Safe registered engineer (registration number {SITE.gasSafe}).
        Our full trading address is shown on every quote and invoice. You can contact us on{" "}
        <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or at{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We are not VAT registered, so our prices
        have no VAT added.
      </p>

      <h2>2. Quotes and bookings</h2>
      <ul>
        <li>
          Every job starts with a written quote or an online booking that sets out the work, the price
          and any payment due upfront. A price given by phone or message before then is a guide only.
        </li>
        <li>
          Your contract with us begins when you accept the quote or complete an online booking and,
          where the quote asks for it, pay the amount due.
        </li>
        <li>
          A quote is based on what we know at the time. If we find something different when we arrive,
          we&apos;ll explain it and agree any change in price with you before doing extra work.
        </li>
      </ul>

      <h2>3. Appointments and arrival</h2>
      <ul>
        <li>
          Our working hours are Monday to Friday, 8am to 6pm, and Saturday, 8am to 2pm. Any other
          times are by arrangement and are priced on the quote.
        </li>
        <li>
          You choose a four-hour arrival slot when you book, and we&apos;ll message you when
          we&apos;re on our way. If something outside our control, such as an earlier job overrunning
          or illness, means we can&apos;t make your slot, we&apos;ll tell you as soon as we can and
          offer the next available time.
        </li>
      </ul>

      <h2>4. Fault finding and diagnostics</h2>
      <p>
        A fault-find booking covers the time on site stated in your quote, a full diagnostic
        inspection and a digital report of what we found. It does not include parts or the repair
        itself. After a fault find, one of three things usually happens:
      </p>
      <ul>
        <li>we fix it on the day, if the part is in the van and you agree the price;</li>
        <li>
          we need to order a part, in which case we send you a separate quote for the return visit;
          or
        </li>
        <li>
          the boiler isn&apos;t worth repairing, in which case we explain why and talk you through
          your options.
        </li>
      </ul>

      <h2>5. Parts</h2>
      <ul>
        <li>
          We only order parts once you&apos;ve accepted the quote that includes them. Parts remain our
          property until they&apos;re paid for in full.
        </li>
        <li>
          Parts we fit carry the manufacturer&apos;s warranty, and we&apos;ll help you make a claim if
          one fails.
        </li>
        <li>
          Some parts are made or ordered specially for your appliance and can&apos;t be returned. If
          you cancel after we&apos;ve ordered one at your request, we may charge you what it cost us.
        </li>
      </ul>

      <h2>6. Gas safety</h2>
      <p>
        As Gas Safe registered engineers, we must follow the gas industry&apos;s rules on unsafe
        situations. If we find an appliance or installation that is dangerous, we&apos;ll explain the
        risk and, with your permission, make it safe there and then, which can mean turning it off
        and labelling it. If you don&apos;t give permission, we&apos;re required to report it to the
        gas emergency service. A visit where we find and make safe a dangerous appliance is still a
        completed visit, and the booking fee is still due.
      </p>

      <h2>7. Older systems and existing faults</h2>
      <p>
        Older parts, valves and pipework can fail when they&apos;re worked on, however carefully
        it&apos;s done. Where we think that&apos;s likely, we&apos;ll warn you before we start.
        We&apos;re not responsible for faults that were already there before our visit, or for parts
        of your system we didn&apos;t work on, but we&apos;ll always tell you about anything we notice.
      </p>

      <h2>8. What we need from you</h2>
      <ul>
        <li>An adult (18 or over) at the property for the whole visit.</li>
        <li>
          Clear, safe access to the appliances we&apos;re working on, and somewhere for us to park
          nearby. Please tell us about any parking permits or restrictions.
        </li>
        <li>Gas, water and electricity supplies switched on, and pets kept secure.</li>
        <li>
          Anything we should know before we start, such as known hazards, previous problems or any
          asbestos at the property.
        </li>
        <li>
          If you&apos;re a landlord, accurate details for your tenants and the property. We&apos;ll
          arrange access with your tenants for you.
        </li>
      </ul>

      <h2>9. Prices and payment</h2>
      <ul>
        <li>The price is the one shown on your quote or online booking.</li>
        <li>
          Where your quote or booking asks for payment upfront, it&apos;s taken through a secure
          payment page when you accept, and your booking is confirmed once it&apos;s paid.
        </li>
        <li>
          For other work, payment is due when the work is finished, unless your quote says
          otherwise. We&apos;ll send you an invoice.
        </li>
        <li>
          If an invoice isn&apos;t paid on time, we&apos;ll remind you first. If it stays unpaid, we
          may take steps to recover it, including reasonable recovery costs where the law allows.
        </li>
      </ul>

      <h2>10. Your right to cancel</h2>
      <ul>
        <li>
          If you book online, by phone or by email, or agree the work at your home, you can usually
          cancel within 14 days of the contract starting and get a full refund for anything we
          haven&apos;t done.
        </li>
        <li>
          If you ask us to start within those 14 days and then cancel, you&apos;ll pay for the work
          done up to that point. Once a service is fully completed at your request, the right to
          cancel ends.
        </li>
        <li>
          Outside the 14 days, if you need to move or cancel a booking, please tell us as soon as you
          can so we can offer the slot to someone else, and we&apos;ll do our best to rebook you.
        </li>
        <li>
          To cancel, call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </li>
      </ul>

      <h2>11. If something isn&apos;t right</h2>
      <p>
        We carry out all our work with reasonable care and skill. If you think something isn&apos;t
        right, please tell us as soon as possible. Contact us first, give us the chance to look, and
        we&apos;ll put right anything that&apos;s down to our work. For a gas safety concern you can
        also contact the Gas Safe Register.
      </p>

      <h2>12. Our responsibility for loss or damage</h2>
      <p>
        We&apos;re responsible for loss or damage you suffer that is a foreseeable result of us
        breaking these terms or not using reasonable care and skill. We&apos;re not responsible for
        loss that wasn&apos;t foreseeable, or for business losses. Nothing in these terms limits our
        responsibility for death or personal injury caused by our negligence, for fraud, or for
        anything else that can&apos;t lawfully be limited.
      </p>

      <h2>13. Manufacturer warranties</h2>
      <p>
        Most boiler warranties need a yearly service by a Gas Safe registered engineer. Booking it is
        your responsibility, and we&apos;ll send you a reminder when it&apos;s due. We service to the
        manufacturer&apos;s instructions and record it, including in the boiler&apos;s logbook where
        there is one.
      </p>

      <h2>14. Photos and your information</h2>
      <p>
        We may take photos of our work for our records. If we use them in our marketing, we never
        show your address or anything that identifies you. We use your details to carry out the work
        and look after your account, as set out in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>15. Using this website</h2>
      <ul>
        <li>
          Sending an enquiry through this website doesn&apos;t create a contract. Information here is
          general guidance, not advice for your specific situation, and while we aim to keep it
          accurate we can&apos;t guarantee it&apos;s complete.
        </li>
        <li>
          The content, branding and images on this website belong to JDH Gas Services and may not be
          copied or reused without permission.
        </li>
      </ul>

      <h2>16. General</h2>
      <p>
        We may update these terms from time to time; the version that applies to your job is the one
        in place when you accepted your quote. If any part of these terms can&apos;t be enforced, the
        rest still applies. These terms are governed by the law of England and Wales, and any dispute
        will be dealt with by the courts of England and Wales.
      </p>
    </LegalShell>
  );
}
