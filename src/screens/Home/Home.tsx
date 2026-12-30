import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header, NAV_ITEMS } from '../../components/Header';
import { Hero } from '../Hero';
import { Projects } from '../Projects';
import { ProjectDetails } from '../ProjectDetails';
import { ResumeViewer } from '../ResumeViewer';
import { Experience } from '../Experience';
import { OffTheClock } from '../OffTheClock';
import { Contact } from '../Contact';
import { SkillsFooter } from '../SkillsFooter';
import type { ProjectFilter, ProjectItem } from '../../data/projects';

export function Home() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedMode, setSelectedMode] = useState<ProjectFilter>('Apps');
  const navLockUntilRef = useRef<number>(0);

  const openProject = (project: ProjectItem, mode?: ProjectFilter) => {
    setSelectedProject(project);
    if (mode) {
      setSelectedMode(mode);
    } else if (!project.types.includes('Apps')) {
      setSelectedMode('Websites');
    } else {
      setSelectedMode('Apps');
    }
  };

  const handleSelectSection = (id: string) => {
    setActiveSection(id);
    // Lock scroll-spy briefly while smooth-scrolling so the underline glides smoothly without glitching
    navLockUntilRef.current = performance.now() + 950;
  };

  // Scroll spy tracks active section on Home (paused while clicking a tab or viewing overlays)
  useEffect(() => {
    if (selectedProject || resumeOpen) return;

    const ids = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      if (performance.now() < navLockUntilRef.current) return;

      const scrollMarker = window.scrollY + Math.max(180, window.innerHeight * 0.32);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      let current = ids[0];
      let bestTop = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker && el.offsetTop >= bestTop) {
          bestTop = el.offsetTop;
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScrollEnd = () => {
      navLockUntilRef.current = 0;
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, [selectedProject, resumeOpen]);

  // Lock background Home scrolling while full-screen ProjectDetails or ResumeViewer is open
  // so Home stays at its EXACT scroll position with zero jump on Back.
  useEffect(() => {
    if (!selectedProject && !resumeOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [selectedProject, resumeOpen]);

  return (
    <>
      {/* Home stays mounted untouched — its scroll position never resets */}
      <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
        <Header
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <div style={{ paddingTop: 'calc(4rem + var(--safe-top))' }}>
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-14">
            <main>
              <Hero onOpenResume={() => setResumeOpen(true)} />
              <Projects onSelectProject={openProject} />
              <Experience />
              <OffTheClock />
              <Contact onOpenResume={() => setResumeOpen(true)} />
            </main>
          </div>

          <SkillsFooter />
        </div>
      </div>

      {/* Independent full-screen scroll container for ProjectDetails */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetails
            key="project-details-screen"
            project={selectedProject}
            viewMode={selectedMode}
            onBack={() => setSelectedProject(null)}
            onSelectProject={openProject}
          />
        )}
      </AnimatePresence>

      {/* Independent full-screen PDF Resume Viewer */}
      <AnimatePresence>
        {resumeOpen && (
          <ResumeViewer
            key="resume-viewer-screen"
            onBack={() => setResumeOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
