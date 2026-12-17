"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { SERVICES, img } from "@/lib/data";
export default function ServiceRows() {
  const ul = useRef<HTMLUListElement>(null);
  // touch screens have no hover: highlight the row crossing the middle of the viewport
  useEffect(() => {
    const rows = ul.current!.querySelectorAll(".row");
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "-45% 0px -45% 0px" });
    rows.forEach(r => io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <ul className="rows" ref={ul}>
      {SERVICES.map(s => (
        <li className="row" key={s.slug}>
          <Link href={`/${s.slug}/`}>
            <span className="n">{s.n}</span><h3>{s.name}</h3>
            <img className="th" src={img(s.img)} alt="" loading="lazy" />
            <span className={s.quote ? "p q" : "p"}>{s.price}{s.unit && <small>{s.unit}</small>}</span>
            <span className="d">{s.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
