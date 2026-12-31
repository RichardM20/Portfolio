import { lazy, Suspense, useState } from "react";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/hero/HeroSection";
import { ExperienceSection } from "./components/sections/experience/ExperienceSection";
import { ProjectsSection } from "./components/sections/projects/ProjectsSection";
import { AboutSection } from "./components/sections/about/AboutSection";
import { LanguageProvider } from "./contexts/LanguageProvider";
import { ThemeProvider } from "./contexts/ThemeProvider";
import { useProfile } from "./hooks/useProfile";
import type { Experience } from "./lib/config/experience";

const AdminPanel = lazy(() => import("./components/admin/AdminPanel"));

function isAdminEntry() {
  return (
    document.querySelector('meta[name="x-admin"]')?.getAttribute("content") ===
    "1"
  );
}

function Portfolio() {
  const profile = useProfile();
  const [related, setRelated] = useState<Experience | null>(null);
  return (
    <div id="inicio">
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection
          profile={profile?.personalInfo}
          links={profile?.socialLinks}
        />
        <ExperienceSection
          years={profile?.personalInfo.experience}
          onShowRelated={setRelated}
        />
        <ProjectsSection
          related={related}
          onClearRelated={() => setRelated(null)}
        />
        <AboutSection />
      </main>
      <Footer name={profile?.personalInfo.name} />
    </div>
  );
}

export default function App() {
  const content = isAdminEntry() ? (
    <Suspense
      fallback={<div className="wrap catalog-message">Cargando...</div>}
    >
      <AdminPanel />
    </Suspense>
  ) : (
    <Portfolio />
  );
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>{content}</LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
