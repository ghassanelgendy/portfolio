import { Link } from "react-router-dom";
import { useDocumentMeta, SEO_CONFIG } from "../hooks/useDocumentMeta";

export default function NotFound() {
  useDocumentMeta(SEO_CONFIG.notFound);
  return (
    <div className="min-h-[60vh] py-10">
      <p className="label">
        <span className="text-signal">404</span> / Not found
      </p>
      <h1 className="font-display mt-5 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight text-fg sm:text-7xl">
        Nothing is deployed at this address.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-dim">
        The link may be old or mistyped. Try one of these instead.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-signal px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-fg"
        >
          Back home <span aria-hidden>→</span>
        </Link>
        <Link to="/projects" className="link text-sm text-fg">Projects</Link>
        <Link to="/blog" className="link text-sm text-fg">Blog</Link>
      </div>
    </div>
  );
}
