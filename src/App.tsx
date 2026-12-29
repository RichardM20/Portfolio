import { lazy, Suspense } from "react";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/hero/HeroSection";
import { ProjectsSection } from "./components/sections/projects/ProjectsSection";
import { AboutSection } from "./components/sections/AboutSection";
import { LanguageProvider } from "./contexts/LanguageProvider";
import { ThemeProvider } from "./contexts/ThemeProvider";
import { useProfile } from "./hooks/useProfile";

const AdminPanel = lazy(() => import("./components/admin/AdminPanel"));
const ADMIN_PATH = (import.meta.env.VITE_ADMIN_PATH || "/gestion-privada-rj").replace(/\/+$/, "");

function isAdminRoute() {
  const current = window.location.pathname.replace(/\/+$/, "") || "/";
  return current === ADMIN_PATH;
}

function Portfolio() {
  const { personalInfo, socialLinks, stats } = useProfile();
  return (
    <div id="inicio">
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection profile={personalInfo} />
        <ProjectsSection />
        <AboutSection experience={personalInfo?.experience || stats?.experience} />
      </main>
      <Footer profile={personalInfo} links={socialLinks} />
    </div>
  );
}

export default function App() {
  const content = isAdminRoute() ? (
    <Suspense fallback={<div className="wrap catalog-message">Cargando...</div>}>
      <AdminPanel />
    </Suspense>
  ) : (
    <Portfolio />
  );
  return <ErrorBoundary><ThemeProvider><LanguageProvider>{content}</LanguageProvider></ThemeProvider></ErrorBoundary>;
}
