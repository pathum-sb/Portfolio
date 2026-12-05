import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ReferencesSection } from './components/ReferencesSection';
import { SiteFooter } from './components/SiteFooter';
import { StackSection } from './components/StackSection';
import { WorkSection } from './components/WorkSection';
import { ProjectDetailPage } from './components/case-study/ProjectDetailPage';
import {
  getCaseStudyBySlug,
  type EngineeringCaseStudy,
} from './data/caseStudies';
import type { ProjectCaseStudy } from './data/portfolio';

const DEFAULT_TITLE =
  'Pathum Sanjaya Bandara — Full-Stack Developer & Software Engineering Intern';
const DEFAULT_DESCRIPTION =
  'Pathum Sanjaya Bandara — Full-Stack Developer and Software Engineering Intern in Colombo, Sri Lanka. BICT (Hons) undergraduate at the University of Sri Jayewardenepura, builder of production retail ERP & POS systems, RAG AI pipelines, IoT telemetry, and 56th globally in IEEEXtreme 19.0.';

function parseProjectRoute(pathname: string): { isProjectRoute: boolean; slug: string | null } {
  const cleaned = pathname.replace(/\/+$/, '');
  const match = cleaned.match(/^\/projects\/([^/]+)$/);
  if (!match) {
    return { isProjectRoute: false, slug: null };
  }
  return { isProjectRoute: true, slug: decodeURIComponent(match[1]) };
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const { isProjectRoute, slug } = parseProjectRoute(pathname);
  const activeCaseStudy = slug ? getCaseStudyBySlug(slug) : null;

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (activeCaseStudy) {
      document.title = activeCaseStudy.seoTitle;
      metaDesc?.setAttribute('content', activeCaseStudy.seoDescription);
    } else {
      document.title = DEFAULT_TITLE;
      metaDesc?.setAttribute('content', DEFAULT_DESCRIPTION);
    }
  }, [activeCaseStudy]);

  const navigateToCaseStudy = useCallback((targetSlug: EngineeringCaseStudy['slug']) => {
    const nextPath = `/projects/${targetSlug}`;
    setSelectedProject(null);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
  }, []);

  const navigateBackToProjects = useCallback(() => {
    setSelectedProject(null);
    window.history.pushState({}, '', '/#work');
    setPathname('/');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const workSection = document.getElementById('work');
        if (workSection) {
          workSection.scrollIntoView({ behavior: 'auto' });
        }
      });
    });
  }, []);

  const handleSelectProject = useCallback(
    (project: ProjectCaseStudy) => {
      if (project.caseStudySlug) {
        navigateToCaseStudy(project.caseStudySlug);
        return;
      }
      setSelectedProject(project);
    },
    [navigateToCaseStudy]
  );

  if (isProjectRoute && activeCaseStudy) {
    return (
      <>
        <CustomCursor />
        <ProjectDetailPage
          study={activeCaseStudy}
          onBackToProjects={navigateBackToProjects}
          onNavigateCaseStudy={navigateToCaseStudy}
        />
      </>
    );
  }

  if (isProjectRoute && !activeCaseStudy) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--bone)] flex flex-col">
        <CustomCursor />
        <main className="lp-pad flex-1 flex flex-col justify-center py-24">
          <div className="lp-kick mb-5">
            <i aria-hidden="true" />
            <b>404</b>
            <span>Project Not Found</span>
          </div>
          <h1 className="lp-disp text-[clamp(44px,9vw,96px)] text-[var(--bone)]">
            Case study unavailable
          </h1>
          <p className="mt-4 text-[16px] text-[var(--smoke)] max-w-[46ch]">
            The requested project route could not be found. Return to the portfolio to explore
            available engineering case studies.
          </p>
          <div className="mt-8">
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigateBackToProjects();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--acid)] text-[var(--bg)] text-[14px] font-semibold hover:bg-[var(--bone)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </a>
          </div>
        </main>
        <div className="lp-pad pb-10">
          <SiteFooter />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--bone)]">
      <CustomCursor />
      <Header />

      <main id="content">
        <Hero />
        <AboutSection />
        <WorkSection onSelectProject={handleSelectProject} />
        <StackSection onSelectProject={handleSelectProject} />
        <ExperienceSection onSelectProject={handleSelectProject} />
        <ReferencesSection />
        <ContactSection />
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
