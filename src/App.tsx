import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/hero/HeroSection";
import { ProjectsSection } from "./components/sections/projects/ProjectsSection";
import { AboutSection } from "./components/sections/AboutSection";
import { LanguageProvider } from "./contexts/LanguageProvider";
import { ThemeProvider } from "./contexts/ThemeProvider";
import { useProfile } from "./hooks/useProfile";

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
  return <ErrorBoundary><ThemeProvider><LanguageProvider><Portfolio /></LanguageProvider></ThemeProvider></ErrorBoundary>;
}
