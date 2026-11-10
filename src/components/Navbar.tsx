import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/projects", label: "Projects" },
  // { to: "/studio", label: "Creative Studio" }, // Hidden for now
  { to: "/skills", label: "Experience" },
  { to: "/blog", label: "Blog" },
  { to: "/toolbox", label: "Toolbox" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line border-t-[3px] border-t-signal bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setIsOpen(false)} className="group flex items-center gap-3">
          <img
            src="/android-chrome-192x192.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 group-hover:-rotate-12"
          />
          <span className="font-semibold tracking-tight text-fg">Ghassan Elgendy</span>
          <span className="label hidden sm:inline">Cloud · Automation · IT</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  "text-sm transition-colors",
                  isActive
                    ? "text-fg underline decoration-signal decoration-2 underline-offset-[6px]"
                    : "text-dim hover:text-fg",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
          className="label -mr-2 px-2 py-2 text-fg md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-nav" className="border-t border-line md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 sm:px-6">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  [
                    "flex items-center justify-between border-b border-line py-4 text-lg last:border-b-0",
                    isActive ? "text-signal" : "text-fg",
                  ].join(" ")
                }
              >
                {link.label}
                <span aria-hidden className="text-faint">→</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
