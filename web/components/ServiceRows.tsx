import Link from "next/link";
import { SERVICES, img } from "@/lib/data";
export default function ServiceRows() {
  return (
    <ul className="rows">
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
