"use client";
import { useState } from "react";
import { SITE } from "@/lib/data";

/* No backend: builds a pre-filled text message from the form fields. */
export default function BookForm({ quote = false }: { quote?: boolean }) {
  const [f, setF] = useState({ pkg: "Full Detail", car: "", zip: "", when: "", need: "" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const body = quote
    ? `Quote request\nVehicle: ${f.car}\nCity/ZIP: ${f.zip}\nNeeds: ${f.need}`
    : `Booking request\nPackage: ${f.pkg}\nVehicle: ${f.car}\nCity/ZIP: ${f.zip}\nPreferred time: ${f.when}`;
  return (
    <form className="bform" onSubmit={e => e.preventDefault()}>
      {!quote && (
        <label>Package
          <select id="pkg" value={f.pkg} onChange={set("pkg")}>
            <option>Basic Wash ($125)</option><option>Full Detail ($199)</option><option>Paint Correction (quote)</option><option>Ceramic Coating (quote)</option>
          </select>
        </label>
      )}
      <label>Year, make and model<input id="car" value={f.car} onChange={set("car")} placeholder="2022 Ford F-150" /></label>
      <label>City or ZIP<input id="zip" value={f.zip} onChange={set("zip")} placeholder="77024" /></label>
      {quote
        ? <label>What it needs<input id="need" value={f.need} onChange={set("need")} placeholder="Paint correction, ceramic coating" /></label>
        : <label>Preferred day and time<input id="when" value={f.when} onChange={set("when")} placeholder="Saturday morning" /></label>}
      <div className="hero-cta">
        <a className="btn" href={`sms:${SITE.tel}?&body=${encodeURIComponent(body)}`}>{quote ? "Text for a quote" : "Text to book"}</a>
        <a className="btn ghost" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a>
      </div>
      <p className="note">Your text goes straight from your phone to ours. This website doesn't collect or store anything you type.</p>
    </form>
  );
}
