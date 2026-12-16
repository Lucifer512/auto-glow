"use client";
import { useState } from "react";
import { PAIRS, GALLERY, img, type Pair } from "@/lib/data";

function Compare({ p }: { p: Pair }) {
  const [x, setX] = useState(50);
  return (
    <div className="ba">
      <h3>{p.title}</h3>
      <div className="cmp" style={{ ["--x" as string]: `${x}%` }}>
        <img src={img(p.after)} alt={`${p.alt} after`} loading="lazy" />
        <img className="a" src={img(p.before)} alt={`${p.alt} before`} loading="lazy" />
        <span className="bar" /><span className="tag b">After</span><span className="tag f">Before</span>
        <input type="range" min={0} max={100} value={x} onChange={e => setX(+e.target.value)} aria-label={`Compare ${p.alt} before and after`} />
      </div>
    </div>
  );
}
export function Compares({ count = 3 }: { count?: number }) {
  return <div className="ba-g">{PAIRS.slice(0, count).map(p => <Compare key={p.title} p={p} />)}</div>;
}
export function Gallery({ count = 8 }: { count?: number }) {
  return <div className="gal">{GALLERY.slice(0, count).map(g => <figure key={g.src}><img src={img(g.src)} alt={g.alt} loading="lazy" /></figure>)}</div>;
}
