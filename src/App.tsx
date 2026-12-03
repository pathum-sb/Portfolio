import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProcessSection } from './components/ProcessSection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ReferencesSection } from './components/ReferencesSection';
import { StackSection } from './components/StackSection';
import { WorkSection } from './components/WorkSection';
import type { ProjectCaseStudy } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--bone)]">
      <CustomCursor />
      <Header />

      <main id="content">
        <Hero />
        <AboutSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <StackSection onSelectProject={setSelectedProject} />
        <ProcessSection />
        <ExperienceSection onSelectProject={setSelectedProject} />
        <ReferencesSection />
        <ContactSection />
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
