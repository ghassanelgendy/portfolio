import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocation, type Location } from "react-router-dom";
import gsap from "gsap";
import { setRevealBaseDelay } from "../lib/reveal";

interface PageTransitionProps {
  children: (location: Location) => ReactNode;
}

const ROUTE_LABELS: [prefix: string, label: string][] = [
  ["/projects", "Projects"],
  ["/skills", "Experience"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

function labelFor(pathname: string) {
  if (pathname === "/") return "Home";
  return ROUTE_LABELS.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "";
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Orange panel wipes up over the page, the route swaps (and scrolls to top) while covered,
// then the panel continues off the top. Children render the location that is currently shown.
export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [reduced] = useState(prefersReducedMotion);
  const coverRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Query/hash changes on the same page don't need a wipe
  const displayed = reduced || location.pathname === shown.pathname ? location : shown;

  // Timeline lives in a ref: the route swap mid-animation must not cancel the exit half
  const shownPathRef = useRef(location.pathname);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (reduced) {
      window.scrollTo(0, 0);
      return;
    }
    if (location.pathname === shownPathRef.current) return;

    const cover = coverRef.current;
    const label = labelRef.current;
    if (!cover || !label) return;

    timelineRef.current?.kill();
    label.textContent = labelFor(location.pathname);
    const alreadyCovering = cover.style.visibility === "visible";
    setRevealBaseDelay(320);

    const tl = gsap.timeline();
    if (!alreadyCovering) {
      tl.set(cover, { visibility: "visible", yPercent: 100 });
    }
    tl.to(cover, { yPercent: 0, duration: 0.42, ease: "power3.inOut" })
      .fromTo(label, { yPercent: 110 }, { yPercent: 0, duration: 0.35, ease: "power3.out" }, "-=0.2")
      .add(() => {
        window.scrollTo(0, 0);
        shownPathRef.current = location.pathname;
        setShown(location);
      })
      .to(label, { yPercent: -110, duration: 0.3, ease: "power3.in" }, "+=0.08")
      .to(cover, { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, "-=0.15")
      .set(cover, { visibility: "hidden" })
      .add(() => setRevealBaseDelay(0));
    timelineRef.current = tl;
  }, [location, reduced]);

  useEffect(() => () => { timelineRef.current?.kill(); }, []);

  return (
    <>
      <div
        ref={coverRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-signal"
        style={{ visibility: "hidden" }}
      >
        <span className="mask-line">
          <span
            ref={labelRef}
            className="font-display block text-5xl font-extrabold tracking-tight text-canvas sm:text-8xl"
          />
        </span>
      </div>
      {children(displayed)}
    </>
  );
}
