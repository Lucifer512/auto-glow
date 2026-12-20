import { Rating, Count } from "@/components/Stat";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import pages from "@/data/pages.json";
import PageBody from "@/components/PageBody";
import Cta from "@/components/Cta";
import { SITE } from "@/lib/data";

type P = { title: string; desc: string; blocks: [string, string][] };
const data = pages as unknown as Record<string, P>;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(data).map(slug => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const p = data[slug];
  return p ? { title: p.title, description: p.desc, alternates: { canonical: `/${slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const p = data[slug];
  if (!p) notFound();
  const h1 = p.blocks.find(b => b[0] === "h1")?.[1] ?? p.title;
  const rest = p.blocks.filter(b => b[0] !== "h1");
  // Paragraphs before the first h2 are the intro; the rest go through the body template.
  const firstH2 = rest.findIndex(b => b[0] === "h2");
  const intro = (firstH2 < 0 ? rest : rest.slice(0, firstH2)).filter(b => b[0] === "p");
  const body = firstH2 < 0 ? [] : rest.slice(firstH2);
  const faqLd = rest.some(b => b[0] === "summary") && {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: rest.flatMap((b, i) => b[0] === "summary" ? [{ "@type": "Question", name: b[1], acceptedAnswer: { "@type": "Answer", text: rest[i + 1]?.[1] ?? "" } }] : []),
  };
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="label">{slug.endsWith("-tx") ? "Service area" : "Auto Glow"}</p>
          <h1>{h1}</h1>
          {intro[0] && <p className="lead">{intro[0][1]}</p>}
          <div className="hero-cta"><a className="btn" href={`sms:${SITE.tel}`}>Text to book</a><a className="btn ghost" href={`tel:${SITE.tel}`}>Call {SITE.phone}</a></div>
          <p className="hero-meta"><span><span className="star">★★★★★</span> <Rating /> stars from <Count /> Google reviews</span></p>
        </div>
      </section>
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <PageBody slug={slug} blocks={[...intro.slice(1), ...body]} />
      <Cta />
    </>
  );
}
