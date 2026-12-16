export default function Faq({ items, open = true }: { items: string[][]; open?: boolean }) {
  return (
    <div className="faq">
      {items.map(([q, a], i) => <details key={q} open={open && i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}
