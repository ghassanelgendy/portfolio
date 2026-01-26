import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import CreativeStudio from "./pages/CreativeStudio";
import SkillsExperience from "./pages/SkillsExperience";
import FunZone from "./pages/FunZone";
import BlogPost from "./pages/BlogPost";
import PortalHub from "./pages/PortalHub";
import Login from "./pages/Login";
import ECard from "./pages/ECard";
import NotFound from "./pages/NotFound";
import PageTransition from "./components/PageTransition";

// Admin Components
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ProjectsManager from "./pages/admin/ProjectsManager";
import GraphicsManager from "./pages/admin/GraphicsManager";
import ReelsManager from "./pages/admin/ReelsManager";
import BlogManager from "./pages/admin/BlogManager";
import HobbiesManager from "./pages/admin/HobbiesManager";
import CertsManager from "./pages/admin/CertsManager";
import BadgesManager from "./pages/admin/BadgesManager";
import SettingsManager from "./pages/admin/SettingsManager";
import MessagesManager from "./pages/admin/MessagesManager";

import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isECardRoute = location.pathname === "/e-card";

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const xOffset = Math.max(-120, Math.min(120, y * 0.04));
        const yOffset = Math.max(-160, Math.min(160, y * 0.06));
        document.documentElement.style.setProperty("--bg-x", `${xOffset}px`);
        document.documentElement.style.setProperty("--bg-y", `${yOffset}px`);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Admin routes have their own layout
  if (isAdminRoute) {
    return (
      <div className="min-h-screen text-slate-100">
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ProjectsManager />} />
            <Route path="graphics" element={<GraphicsManager />} />
            <Route path="reels" element={<ReelsManager />} />
            <Route path="blog" element={<BlogManager />} />
            <Route path="hobbies" element={<HobbiesManager />} />
            <Route path="certs" element={<CertsManager />} />
            <Route path="badges" element={<BadgesManager />} />
            <Route path="settings" element={<SettingsManager />} />
            <Route path="messages" element={<MessagesManager />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    );
  }

  // Public routes
  return (
    <div className="min-h-screen text-slate-100">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-sky-500 blur-3xl spotlight-slow-a" />
          <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-sky-600 blur-3xl spotlight-slow-b" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
          {!isECardRoute && <Navbar />}
          <PageTransition>
            <main className="pt-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/studio" element={<CreativeStudio />} />
                <Route path="/skills" element={<SkillsExperience />} />
                <Route path="/blog" element={<FunZone />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<PortalHub />} />
                <Route path="/login" element={<Login />} />
                <Route path="/e-card" element={<ECard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </PageTransition>
        </div>

        {!isECardRoute && <Footer />}
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <SpeedInsights />
      <Analytics />
    </AuthProvider>
  );
}

export default App;
