import { useCallback, useEffect, useState } from 'react';
import { PortfolioProject, portfolioProjects } from './data/projects';
import { PageId, siteConfig } from './data/siteConfig';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

const validPages: PageId[] = ['home', 'portfolio', 'about', 'services', 'contact'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return validPages.includes(hash) ? hash : 'home';
}

const pageTitles: Record<PageId, string> = {
  home: `${siteConfig.businessName} — ${siteConfig.headline}`,
  portfolio: `Portfolio — ${siteConfig.businessName}`,
  about: `About — ${siteConfig.businessName}`,
  services: `Services — ${siteConfig.businessName}`,
  contact: `Contact — ${siteConfig.businessName}`,
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [referenceProjectTitle, setReferenceProjectTitle] = useState<string | undefined>(undefined);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = pageTitles[activePage];
  }, [activePage]);

  const handleRequestService = useCallback(
    (serviceName: string, projectTitle?: string) => {
      setSelectedProject(null);
      setPreselectedService(serviceName);
      setReferenceProjectTitle(projectTitle);
      navigate('contact');
    },
    [navigate]
  );

  const handleRequestDesign = useCallback(() => {
    setPreselectedService(undefined);
    setReferenceProjectTitle(undefined);
    navigate('contact');
  }, [navigate]);

  const selectedIndex = selectedProject
    ? portfolioProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const prevIndex = (selectedIndex - 1 + portfolioProjects.length) % portfolioProjects.length;
    setSelectedProject(portfolioProjects[prevIndex]);
  }, [selectedIndex]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextIndex = (selectedIndex + 1) % portfolioProjects.length;
    setSelectedProject(portfolioProjects[nextIndex]);
  }, [selectedIndex]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onRequestDesign={handleRequestDesign}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectProject={setSelectedProject}
            onRequestService={handleRequestService}
          />
        )}

        {activePage === 'portfolio' && (
          <PortfolioPage
            onSelectProject={setSelectedProject}
            onRequestService={handleRequestService}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={navigate} />}

        {activePage === 'services' && (
          <ServicesPage onRequestService={(serviceName) => handleRequestService(serviceName)} />
        )}

        {activePage === 'contact' && (
          <ContactPage
            preselectedService={preselectedService}
            referenceProjectTitle={referenceProjectTitle}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />

      <LightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        hasMultiple={portfolioProjects.length > 1}
        onRequestSimilar={(project) =>
          handleRequestService(project.requestedServiceName, project.title)
        }
      />
    </div>
  );
}
