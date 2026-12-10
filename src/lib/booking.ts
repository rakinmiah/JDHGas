// Online booking runs on Jamie's ServiceM8 account (the Services add-on, switched
// over from QuoteLion/BookLion in Dec 2026). Two services are bookable and paid in
// full at booking: the full strip down and the in-depth service, with an optional
// radiator assessment. Prices, arrival windows (four hours), the weekday-only
// availability (from ServiceM8's operating hours) and the business name shown in
// the booking page are all set in ServiceM8, not here. Every other job still comes
// through call, WhatsApp or the enquiry form.

export const BOOKING_ORIGIN = "https://book.servicem8.com";

const VENDOR_UUID = "01a1cc51-6736-7161-ad35-a9134c8ef48b";

/** The standalone booking page (fallback link, opens in a new tab). */
export const BOOKING_PAGE_URL = `${BOOKING_ORIGIN}/request_service_booking?strVendorUUID=${VENDOR_UUID}`;

/** The same page, for the iframe on /book. ServiceM8 sends no frame-blocking
 *  headers (checked 10 Dec 2026), so it can sit inside our page. */
export const BOOKING_EMBED_URL = BOOKING_PAGE_URL;

/** Our own booking page, which every "Book online" CTA points to. */
export const BOOK_HREF = "/book";

/** Set false to make the servicing page lead with Call instead of Book online. */
export const BOOKING_LIVE = true;
