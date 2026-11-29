import type { Metadata } from "next";
import { LegalShell } from "@/components/sections/LegalShell";

export const metadata: Metadata = {
  title: "Cookie Policy | JDH Gas Services",
  description: "How JDH Gas Services uses cookies on this website and how to manage your choices.",
  // noindex: these pages were consuming brand-SERP sitelink slots that should
  // go to service pages (Aug 2026 data panel). Still linked in the footer.
  robots: { index: false, follow: true },
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicy() {
  return (
    <LegalShell title="Cookie Policy" href="/cookie-policy" updated="26 June 2026">
      <p>
        This website uses a small number of cookies (little files stored on your device) to help
        the site work and to understand how it&apos;s used. We keep these to a minimum.
      </p>

      <h2>Essential cookies</h2>
      <p>
        These are needed for the website to function (for example, remembering your cookie choice).
        They don&apos;t track you and are always on.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Google Analytics to collect anonymous statistics about how visitors use the site,
        such as which pages are popular. This helps us improve the website.
      </p>
      <p>
        No analytics cookies are set unless you accept them. If you decline, or before you&apos;ve
        chosen, Google Analytics still records anonymous, aggregated measurements using Google&apos;s
        Consent Mode. These set no cookies, store nothing on your device and can&apos;t identify
        you. Accepting turns on the full analytics cookies. Either choice is fine and won&apos;t
        affect your use of the site.
      </p>

      <h2>Session insights (Microsoft Clarity)</h2>
      <p>
        If you accept, we also use <strong>Microsoft Clarity</strong> to understand how the site is
        used, through aggregated heatmaps and anonymised session replays (such as general mouse
        movement, clicks and scrolling). This only runs after you accept — never beforehand. Clarity
        automatically masks text and form fields, so anything you type, including your name, phone
        number, email or postcode, is never recorded. It does not identify you.
      </p>

      <h2>Managing cookies</h2>
      <p>
        You can accept or decline analytics cookies using the banner shown when you first visit. You
        can also block or delete cookies through your browser settings at any time, though some parts
        of the site may not work as well if you do.
      </p>

      <h2>More information</h2>
      <p>
        For more on how we handle your information, see our <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </LegalShell>
  );
}
