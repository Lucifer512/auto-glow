import Link from "next/link";
export default function NotFound() {
  return <section className="phead"><div className="wrap"><p className="label">404</p><h1>Page not found</h1><p className="lead">That page moved or never existed.</p><Link className="btn" href="/">Back to home</Link></div></section>;
}
