import { Rating, Count } from "./Stat";
import Link from "next/link";
import { AREA_PAGES, AREA_SLUGS, SERVICES, INCLUDED, PAIRS, SITE } from "@/lib/data";
import Faq from "./Faq";
import { Compares, Gallery } from "./BeforeAfter";
import BookForm from "./BookForm";
import ServiceRows from "./ServiceRows";

type B = [string, string];
type Sec = { h: string; blocks: B[] };

function sections(blocks: B[]): { head: B[]; secs: Sec[] } {
  const head: B[] = []; const secs: Sec[] = [];
  for (const b of blocks) {
    if (b[0] === "h2") secs.push({ h: b[1], blocks: [] });
    else (secs.length ? secs[secs.length - 1].blocks : head).push(b);
  }
  return { head, secs };
}

function Inline({ text }: { text: string }) {
  // Turn "Richmond · Sugar Land · All areas" into links when a page exists.
  const parts = text.split(" · ");
  return <p className="nearby">{parts.map((t, i) => {
    const slug = t === "All areas" ? "service-areas" : AREA_PAGES[t];
    return <span key={t}>{i > 0 && " · "}{slug ? <Link href={`/${slug}/`}>{t}</Link> : t}</span>;
  })}</p>;
}

function Blocks({ blocks, slug }: { blocks: B[]; slug: string }) {
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < blocks.length) {
    const [t, x] = blocks[i];
    if (t === "summary") {
      const items: string[][] = [];
      while (i < blocks.length && blocks[i][0] === "summary") { items.push([blocks[i][1], blocks[i + 1]?.[0] === "p" ? blocks[i + 1][1] : ""]); i += 2; }
      out.push(<Faq key={i} items={items} open={false} />); continue;
    }
    if (t === "li") {
      const items: string[] = [];
      while (i < blocks.length && blocks[i][0] === "li") items.push(blocks[i++][1]);
      out.push(<ul key={i} className="ticks">{items.map(s => <li key={s}>{s}</li>)}</ul>); continue;
    }
    if (t === "h3") out.push(<h3 key={i} className="h3">{x}</h3>);
    else if (/^\$\d+$/.test(x)) out.push(<p key={i} className="bigprice">{x}</p>);
    else if (/^(Part of|Quote by|Ask for)/.test(x)) out.push(<p key={i} className="qprice">{x}</p>);
    else if (x.includes(" · ") && /All areas/.test(x)) out.push(<Inline key={i} text={x} />);
    else if (/^Send these in one text|^How booking works/.test(x)) { /* replaced by the form */ }
    else if (x === "{{reviews}}") out.push(<p key={i}><Rating /> stars from <Count /> reviews on Google.</p>);
    else out.push(<p key={i}>{x}</p>);
    i++;
  }
  return <>{out}</>;
}

export default function PageBody({ slug, blocks }: { slug: string; blocks: B[] }) {
  const { head, secs } = sections(blocks);
  const isForm = slug === "book" || slug === "contact";
  const skipForm = (b: B[]) => (isForm ? b.filter(x => !(x[0] === "li" && /Package|Year, make|City or ZIP|Preferred day|What it needs/.test(x[1]))) : b);
  return (
    <>
      {slug === "services" && (
        <section className="sec"><div className="wrap">
          <ServiceRows />
          <h2 className="h2s">Also part of the packages</h2>
          <ul className="inc">{INCLUDED.map(s => <li key={s.name}><Link href={`/${s.slug}/`}><b>{s.name}</b><em>{s.price}</em><span>{s.text}</span></Link></li>)}</ul>
        </div></section>
      )}
      {slug === "pricing" && (
        <section className="sec"><div className="wrap">
          <h2 className="h2s">Straightforward pricing</h2>
          <ServiceRows />
          <p className="note">One price for cars, SUVs and trucks. The van brings its own water and power. Paint correction and ceramic coating are quoted from a couple of daylight photos: <a href={`sms:${SITE.tel}`}>text them to {SITE.phone}</a>.</p>
        </div></section>
      )}
      {head.length > 0 && !isForm && <section className="sec doc"><div className="wrap narrow"><Blocks blocks={head} slug={slug} /></div></section>}
      {isForm && <section className="sec"><div className="wrap narrow"><BookForm quote={slug === "contact"} /></div></section>}
      {secs.map(s => {
        if (slug === "pricing" && s.h === "Package prices") return null;
        if (slug === "services" && s.h === "Services and prices") return null;
        const work = /^(Recent work|Before and after)/.test(s.h);
        const finished = s.h === "Finished cars";
        const areas = slug === "service-areas";
        return (
          <section className={`sec doc ${work ? "ba-sec" : ""}`} key={s.h}>
            <div className="wrap narrow">
              <h2 className="h2s">{s.h}</h2>
              {work ? <><Blocks blocks={s.blocks.filter(b => b[0] === "p" && !/See more/.test(b[1]))} slug={slug} /><Compares count={slug === "our-work" ? PAIRS.length : 3} />{slug !== "our-work" && <p className="note"><Link href="/our-work/">See more of our work</Link></p>}</>
                : finished ? <Gallery />
                : areas ? <ul className="areas-ul">{s.blocks.filter(b => b[0] === "li").map(b => <li key={b[1]}>{AREA_PAGES[b[1]] ? <Link href={`/${AREA_PAGES[b[1]]}/`}>{b[1]}</Link> : b[1]}</li>)}</ul>
                : <Blocks blocks={skipForm(s.blocks)} slug={slug} />}
            </div>
          </section>
        );
      })}
    </>
  );
}
export { AREA_SLUGS, SERVICES };
