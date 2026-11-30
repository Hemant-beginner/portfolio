import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { RevealFooter } from './RevealFooter';
import { ScrollProgress } from '../ui/ScrollProgress';

export const Layout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-dvh flex flex-col overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <ScrollProgress />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:min-h-[44px] focus:inline-flex focus:items-center focus:px-4 focus:py-2 focus:bg-[var(--accent-amber)] focus:text-[var(--text-on-accent)] focus:font-semibold focus:rounded-md focus:outline-none"
      >
        Skip to main content
      </a>

      <Header />

      <main
        id="main-content"
        className="flex-1 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10 pb-28 sm:pb-32"
        tabIndex={-1}
      >
        <Outlet />
      </main>

      <RevealFooter />
    </div>
  );
};
