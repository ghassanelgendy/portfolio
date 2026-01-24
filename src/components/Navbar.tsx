import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Build Gallery" },
  { to: "/studio", label: "Creative Studio" },
  { to: "/skills", label: "Skills" },
  { to: "/fun", label: "Fun Zone" },
];

const Navbar = () => {
  return (
    <header className="sticky top-4 z-20 mb-6 rounded-2xl border border-white/10 bg-[#0b1224]/70 px-4 py-3 shadow-glow-sky backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white">
            <img
              src="/android-chrome-192x192.png"
              alt="Ghassan El Gendy"
              className="h-9 w-9"
            />
          </div>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              Portfolio
            </p>
            <p className="text-base font-semibold text-slate-100">
              Ghassan El Gendy
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-white/10 text-white shadow-inner"
                    : "text-slate-300 hover:text-white hover:bg-white/5",
                ].join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="rounded-full border border-sky-500/60 bg-sky-500/10 px-3 py-2 text-sm font-semibold text-sky-100 transition hover:-translate-y-[1px] hover:border-sky-400 hover:bg-sky-500/20 text-center flex justify-center"
          >
            <span className="block md:hidden">Contact</span>
            <span className="hidden md:block">Let&apos;s Collaborate</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
