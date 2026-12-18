"use client";
import { ReactGoogleReviews } from "react-google-reviews";
import "react-google-reviews/dist/index.css";

// Widget ID from a free Featurable account connected to the Google Business Profile.
// Renders nothing until NEXT_PUBLIC_FEATURABLE_ID is set, so no placeholder reviews ever show.
export default function Reviews() {
  const id = process.env.NEXT_PUBLIC_FEATURABLE_ID;
  if (!id) return null;
  return (
    <section className="sec" id="reviews"><div className="wrap">
      <div className="sec-h"><div><p className="label">Google reviews</p><h2>What customers <span>say.</span></h2></div></div>
      <ReactGoogleReviews layout="carousel" featurableId={id} theme="dark" structuredData={false} />
    </div></section>
  );
}
