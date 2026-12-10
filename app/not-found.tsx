import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="label">404</p>
      <h1 className="h1">This page is not in the Atlas</h1>
      <p className="lede mt-2">The address may be mistyped, or the entry may have been renamed.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2"><Link className="btn-primary" href="/">Atlas overview</Link><Link className="btn" href="/search">Search</Link><Link className="btn" href="/domains">Domain encyclopedia</Link></div>
    </div>
  );
}
