import { SITE } from "@/lib/data";
export default function Cta() {
  return (
    <section className="close" id="contact">
      <div className="wrap">
        <h2>Ready for a<br />clean car?</h2>
        <p>{SITE.hours}. Call, text or send a booking request, and we'll come to you.</p>
        <div className="hero-cta"><a className="btn" href={`sms:${SITE.tel}`}>Text to book</a><a className="btn ghost" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a></div>
      </div>
    </section>
  );
}
