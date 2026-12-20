import Link from "next/link";
import Hero from "@/components/Hero";
import Cta from "@/components/Cta";
import CarShowcase from "@/components/CarShowcase";
import Faq from "@/components/Faq";
import ServiceRows from "@/components/ServiceRows";
import { Compares, Gallery } from "@/components/BeforeAfter";
import { Rating, Count } from "@/components/Stat";
import Reviews from "@/components/Reviews";
import { FAQ, STEPS, WHY, SITE, img } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="trust" aria-label="Why Auto Glow"><div className="wrap"><ul>
        <li><em>01</em>Hand wash only. No brushes.</li><li><em>02</em>One price: car, SUV or truck</li><li><em>03</em>Own water and power</li>
      </ul></div></section>

      <section className="why" id="why"><div className="wrap why-g">
        <div>
          <p className="label">About Auto Glow</p>
          <h2 style={{ margin: "16px 0 30px" }}>Why Houston drivers choose <span>Auto Glow</span></h2>
          <p>{WHY}</p>
          <div className="stat"><div><b><Rating /></b><span>Google rating</span></div><div><b><Count /></b><span>Google reviews</span></div><div><b>7</b><span>Days a week</span></div></div>
        </div>
        <figure className="ph"><img src={img("washed-sport-car-6-sm.jpg")} alt="Green Lamborghini after a mobile wash and detail" loading="lazy" /><figcaption>Detailed on site, Houston</figcaption></figure>
      </div></section>

      <CarShowcase />

      <section className="sec" id="services"><div className="wrap">
        <div className="sec-h"><div><p className="label">Services and prices</p><h2>Built around <span>your drive.</span></h2></div><Link className="btn ghost" href="/services/">All services</Link></div>
        <ServiceRows />
        <p className="note">Interior detailing, steam cleaning and waxing are part of the $199 Full Detail.</p>
      </div></section>

      <section className="sec ba-sec" id="work"><div className="wrap">
        <div className="sec-h"><div><p className="label">Recent work</p><h2>Drag to <span>compare.</span></h2></div><Link className="btn ghost" href="/our-work/">See more work</Link></div>
        <Compares count={3} />
        <div style={{ marginTop: 36 }}><Gallery count={5} /></div>
      </div></section>

      <section className="sec proc"><div className="wrap">
        <div className="sec-h"><div><p className="label">How it works</p><h2>Four steps. <span>Zero drop-off.</span></h2></div></div>
        <ol className="steps">{STEPS.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ol>
      </div></section>

      <section className="sec" id="areas"><div className="wrap">
        <div className="sec-h"><div><p className="label">Service areas</p><h2>Across <span>Greater Houston.</span></h2></div><a className="btn ghost" href={`sms:${SITE.tel}`}>Text your ZIP</a></div>
        <p className="lead">Your driveway, your office lot or your apartment community. We bring the water and power, anywhere in Greater Houston.</p>
      </div></section>

      <Reviews />

      <section className="sec" id="faq" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sec-h"><div><p className="label">FAQ</p><h2>Quick <span>answers.</span></h2></div></div>
        <Faq items={FAQ} />
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} />
      <Cta />
    </>
  );
}
