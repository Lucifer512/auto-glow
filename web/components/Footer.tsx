import Link from "next/link";
import { SITE, SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="f-g">
            <div>
              <h4>{SITE.name}</h4>
              <p>Mobile car wash and detailing across greater Houston.</p>
              <p style={{ marginTop: 10 }}><a href={`tel:${SITE.tel}`}>{SITE.phone}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a>{SITE.hours}</p>
            </div>
            <div><h4>Services</h4>{SERVICES.map(s => <Link key={s.slug} href={`/${s.slug}/`}>{s.name}</Link>)}<Link href="/pricing/">Pricing</Link></div>
            <div><h4>Company</h4><Link href="/our-work/">Our work</Link><Link href="/service-areas/">Service areas</Link><Link href="/faq/">FAQ</Link><Link href="/about/">About</Link><Link href="/contact/">Contact</Link><Link href="/privacy/">Privacy</Link></div>
          </div>
          <p className="small">© 2026 {SITE.name}. 3D car model "Car Concept" by Eric Chadwick, © Darmstadt Graphics Group, <a style={{ display: "inline", textDecoration: "underline" }} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
        </div>
      </footer>
      <nav className="sticky" aria-label="Quick contact">
        <a href={`tel:${SITE.tel}`}>Call</a><a href={`sms:${SITE.tel}`}>Text</a><Link href="/book/">Book</Link>
      </nav>
    </>
  );
}
