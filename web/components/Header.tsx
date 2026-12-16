"use client";
import Link from "next/link";
import { useState } from "react";
import { SITE, img } from "@/lib/data";

const NAV = [["Services", "/services/"], ["Pricing", "/pricing/"], ["Areas", "/service-areas/"], ["Gallery", "/our-work/"], ["FAQ", "/faq/"], ["About", "/about/"], ["Contact", "/contact/"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap hdr">
        <Link className="brand" href="/" aria-label="Auto Glow home" onClick={() => setOpen(false)}>
          <img src={img("logo.jpg")} alt="" width={64} height={64} /><b>Auto <i>Glow</i></b>
        </Link>
        <nav className="main" aria-label="Main">
          {NAV.slice(0, 5).map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <div className="hdr-r">
          <a className="tel" href={`tel:${SITE.tel}`}>{SITE.phone}</a>
          <Link className="btn" href="/book/">Book</Link>
          <button className="burger" aria-expanded={open} aria-controls="mm" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div>
      {open && (
        <div id="mm" className="mm">
          <nav aria-label="Mobile">
            {NAV.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
            <Link href="/book/" onClick={() => setOpen(false)}>Book</Link>
          </nav>
          <a className="btn" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a>
        </div>
      )}
    </header>
  );
}
