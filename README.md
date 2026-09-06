# Portfolio

Personal portfolio site for Ghassan Elgendy — Cloud & DevOps Engineer. A single-page
React app covering projects, a creative studio (graphics/reels), skills & certifications,
a blog, hobbies, and contact, backed by a small Supabase CMS with a single-admin dashboard.

Live at [ghassan.online](https://ghassan.online).

## Stack

- **Frontend:** React 19 + TypeScript, Vite, React Router, Tailwind CSS
- **Motion:** GSAP (ScrollTrigger, Draggable) and anime.js
- **3D:** Three.js via `@react-three/fiber` / `@react-three/drei`
- **Backend:** Supabase (Postgres, Auth, Row Level Security)
- **Storage:** AWS S3 for uploaded media
- **Deployment:** Vercel

## Development

```bash
npm install
npm run dev       # start the Vite dev server
npm run build     # typecheck (tsc -b) and build for production
npm run lint      # run eslint
npm run preview   # preview a production build locally
```

Copy `.env.example` to `.env` and fill in your own Supabase project credentials
(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) to run against real data.

## Project structure

- `src/pages` — routed pages (Home, Projects, Creative Studio, Skills & Experience,
  Fun Zone/Blog, Portal Hub/Contact, and the `admin/` CMS dashboard)
- `src/components` — shared UI (nav, footer, cards, modals, the 3D viewer)
- `src/services` — Supabase data access per content type
- `src/hooks` — motion, SEO meta, and modal-animation hooks
- `db/migrations` — Supabase schema migrations
