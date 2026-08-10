import { Link } from "react-router-dom";
import { ROUTES } from "../lib/routes";

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-gradient-to-b from-brand-navy to-brand-navy-light px-4 py-16 text-center text-white sm:px-6 sm:py-20">
      <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
        Core Competency
        <br />
        <span className="text-brand-surface">Test</span>
      </h1>

      <Link
        to={ROUTES.instructions}
        className="w-full max-w-xs rounded-full border-4 border-white bg-brand-teal px-8 py-4 text-xl font-bold text-white shadow-lg transition hover:bg-white hover:text-brand-teal focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-surface sm:px-10 sm:py-5 sm:text-2xl"
      >
        START
      </Link>
    </div>
  );
}
