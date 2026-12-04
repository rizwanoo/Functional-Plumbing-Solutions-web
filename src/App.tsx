import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { AboutContactPage } from './pages/AboutContactPage';
import type { RoutePath } from './data/brand';

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/services') return '/services';
  if (clean === '/work') return '/work';
  if (clean === '/about-contact' || clean === '/about' || clean === '/contact') {
    return '/about-contact';
  }
  return '/';
}

const PAGE_SEO: Record<RoutePath, { title: string; description: string }> = {
  '/': {
    title: 'Functional Plumbing Solutions — Practical Plumbing Craftsmanship',
    description:
      'Practical plumbing solutions, professional workmanship, and reliable service. Explore Functional Plumbing Solutions and request a project quote.',
  },
  '/services': {
    title: 'Plumbing Services — Functional Plumbing Solutions',
    description:
      'Explore plumbing installations, water supply copper and PEX pipework, leak diagnostics, water heating connections, and kitchen or bath plumbing.',
  },
  '/work': {
    title: 'Our Work & Craft Gallery — Functional Plumbing Solutions',
    description:
      'Browse authentic Functional Plumbing Solutions branding, editorial craftsmanship studies, and direct access to all 45 Instagram posts.',
  },
  '/about-contact': {
    title: 'About & Project Enquiry — Functional Plumbing Solutions',
    description:
      'Learn about Functional Plumbing Solutions (@functional_plumbing_solutions) and submit a plumbing project enquiry or message directly on Instagram.',
  },
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_SEO[currentPath];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const navigate = useCallback((path: RoutePath, hash?: string) => {
    const targetUrl = hash ? `${path}#${hash}` : path;
    if (window.location.pathname !== path || hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(path);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#2E3C49]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}
        {currentPath === '/services' && <ServicesPage onNavigate={navigate} />}
        {currentPath === '/work' && <WorkPage onNavigate={navigate} />}
        {currentPath === '/about-contact' && <AboutContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
