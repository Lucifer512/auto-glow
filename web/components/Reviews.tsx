"use client";
import { useEffect, useState } from "react";

import { loadWidget, type Widget as W } from "@/lib/reviews";

export default function Reviews() {
  const id = process.env.NEXT_PUBLIC_FEATURABLE_ID;
  const [w, setW] = useState<W | null>(null);
  useEffect(() => {
    if (!id) return;
    loadWidget().then(setW);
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
