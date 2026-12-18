"use client";
import { useEffect, useState } from "react";

type R = { author: { name: string; avatarUrl: string | null }; text: string; rating: { value: number }; publishedAt: string };
type W = { reviews: R[]; gbpLocationSummary: { rating: number; reviewsCount: number; writeAReviewUri: string } };

// Free Featurable API: widget ID is public. Nothing renders until the ID is set and reviews load.
export default function Reviews() {
  const id = process.env.NEXT_PUBLIC_FEATURABLE_ID;
  const [w, setW] = useState<W | null>(null);
  useEffect(() => {
    if (!id) return;
    fetch(`https://api.featurable.com/v2/widgets/${id}`).then(r => r.json()).then(d => d.success && setW(d.widget)).catch(() => {});
  }, [id]);
  const list = w?.reviews.filter(r => r.text && r.rating.value >= 4) ?? [];
  if (!w || !list.length) return null;
  const s = w.gbpLocationSummary;
  return (
    <section className="sec" id="reviews"><div className="wrap">
      <div className="sec-h"><div><p className="label">Google reviews</p><h2>What customers <span>say.</span></h2></div>
        <a className="btn ghost" href={s.writeAReviewUri} target="_blank" rel="noopener noreferrer">Write a review</a></div>
      <p className="rv-sum"><span className="star">★★★★★</span> {s.rating} on Google · {s.reviewsCount} reviews</p>
      <ul className="rv-list">{list.map((r, i) => (
        <li className="rv" key={i}>
          <div className="rv-top">{r.author.avatarUrl ? <img src={r.author.avatarUrl} alt="" width={40} height={40} referrerPolicy="no-referrer" /> : <i>{r.author.name[0]}</i>}
            <div><b>{r.author.name}</b><small>{new Date(r.publishedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</small></div></div>
          <span className="star">{"★".repeat(r.rating.value)}</span>
          <p>{r.text}</p>
        </li>))}</ul>
    </div></section>
  );
}
