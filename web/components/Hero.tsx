"use client";
import { useEffect, useRef } from "react";
import { SITE, img } from "@/lib/data";
import { Rating, Count } from "./Stat";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const win = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/* Pinned hero: the section is 3 screens tall, the stage sticks, and scroll progress p (0..1)
   drives five things: photo zoom, headline split, red slash sweep, three stacked words, price line. */
export default function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const w = wrap.current, s = stage.current;
      if (!w || !s) return;
      const r = w.getBoundingClientRect();
      const p = clamp(-r.top / (w.offsetHeight - innerHeight));
      s.style.setProperty("--h", String(win(p, 0, 0.3)));
      s.style.setProperty("--z", String(p));
      s.style.setProperty("--s", String(win(p, 0.05, 0.55)));
      s.style.setProperty("--w1", String(win(p, 0.3, 0.45)));
      s.style.setProperty("--w2", String(win(p, 0.45, 0.6)));
      s.style.setProperty("--w3", String(win(p, 0.6, 0.75)));
      s.style.setProperty("--pr", String(win(p, 0.8, 0.92)));
      s.dataset.go = p > 0.1 ? "1" : "0";
      s.style.setProperty("--o", String(0.1 + 0.3 * win(p, 0.2, 0.5)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero" ref={wrap} id="top">
      <div className="stage" ref={stage}>
        <img className="hero-img" src={img("prewash-foam-sports-car.jpg")} alt="Sports car covered in snow foam in a Houston driveway during a mobile wash" fetchPriority="high" />
        <div className="hero-shade" />
        <i className="sweep" aria-hidden="true" />
        <i className="sweep sweep2" aria-hidden="true" />

        <div className="wrap hero-in">
          <p className="label hero-kick">Mobile carwash &amp; detail · Greater Houston</p>
          <h1>
            <span className="h-a">We come</span>
            <span className="h-b">to you.</span>
          </h1>
          <div className="hero-fade">
            <p className="hero-sub">Premium mobile car washing and detailing, delivered to your home or office throughout Greater Houston. Our fully equipped mobile unit is self-sufficient, bringing its own water and power for a seamless, convenient experience wherever you are.</p>
            <div className="hero-cta">
              <a className="btn" href={`sms:${SITE.tel}`}>Text to book</a>
              <a className="btn ghost" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a>
            </div>
            <div className="hero-meta"><span><span className="star">★★★★★</span> <Rating /> on Google · <Count /> reviews</span><span>{SITE.hours.replace("Open 7 days, ", "Open 7 days · ")}</span></div>
          </div>
        </div>

        <div className="wrap words" aria-hidden="true">
          <span className="w w1">Foam.</span>
          <span className="w w2">Hand wash.</span>
          <span className="w w3">Shine.</span>
          <p className="w-price">Basic Wash $125 <i /> Full Detail $199</p>
        </div>
        <span className="scrollcue" aria-hidden="true">Scroll</span>
      </div>
    </section>
  );
}
