// One shared request to the free Featurable widget API; the same numbers feed every page.
export type Widget = {
  reviews: { author: { name: string; avatarUrl: string | null }; text: string; rating: { value: number }; publishedAt: string }[];
  gbpLocationSummary: { rating: number; reviewsCount: number; writeAReviewUri: string };
};
export const widgetUrl = () => `https://api.featurable.com/v2/widgets/${process.env.NEXT_PUBLIC_FEATURABLE_ID}`;

let p: Promise<Widget | null> | undefined;
export function loadWidget(): Promise<Widget | null> {
  if (!process.env.NEXT_PUBLIC_FEATURABLE_ID) return Promise.resolve(null);
  return (p ??= fetch(widgetUrl()).then(r => r.json()).then(d => (d.success ? d.widget : null)).catch(() => null));
}
