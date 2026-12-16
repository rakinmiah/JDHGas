import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { getGoogleReviews } from "@/lib/google-reviews";

/** Server wrapper: fetches the live Google rating (cached a day) for the mobile Call bar. */
export async function MobileActionBarRated() {
  const { rating, count } = await getGoogleReviews();
  return <MobileActionBar rating={rating} count={count} />;
}
