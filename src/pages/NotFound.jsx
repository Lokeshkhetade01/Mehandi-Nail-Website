import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-7xl text-henna">404</p>
      <h1 className="mt-4 font-display text-2xl text-charcoal">This page wandered off.</h1>
      <p className="mt-2 text-charcoal/60">The page you're looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-henna px-7 py-3 font-utility text-[12px] uppercase tracking-wider text-ivory"
      >
        Back to Home
      </Link>
    </div>
  );
}
