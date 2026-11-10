const Footer = () => {
  return (
    <footer className="mt-24">
      <div className="bg-signal text-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 lg:px-8">
          <div data-reveal className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.08em]">Get in touch</p>
            <a
              href="mailto:info@ghassan.online"
              className="font-display mt-4 inline-block max-w-full text-[clamp(1.35rem,7.4vw,1.9rem)] font-extrabold tracking-tight underline decoration-2 underline-offset-[10px] [overflow-wrap:anywhere] transition-colors hover:text-fg sm:text-5xl"
            >
              info@ghassan.online
            </a>
            <p className="mt-6 max-w-md font-medium">
              Roles, projects, or questions about something I wrote: email is the fastest way to reach me.
            </p>
          </div>
          <ul data-reveal className="space-y-2 md:col-span-4 md:justify-self-end">
            <li className="mb-3 font-mono text-xs uppercase tracking-[0.08em]">Elsewhere</li>
            <li>
              <a className="text-lg font-semibold underline-offset-4 hover:underline" href="https://github.com/ghassanelgendy" target="_blank" rel="noreferrer noopener">
                GitHub ↗
              </a>
            </li>
            <li>
              <a className="text-lg font-semibold underline-offset-4 hover:underline" href="https://www.linkedin.com/in/ghassanelgendy" target="_blank" rel="noreferrer noopener">
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-5 font-mono text-xs text-faint sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} Ghassan Elgendy</span>
        <span>Cairo, Egypt</span>
      </div>
    </footer>
  );
};

export default Footer;
