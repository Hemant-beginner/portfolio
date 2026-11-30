import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { RevealPreloader } from './components/ui/RevealPreloader';
import { Home } from './pages/Home';

const About = React.lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Journey = React.lazy(() => import('./pages/Journey').then((m) => ({ default: m.Journey })));
const Projects = React.lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })));
const ProjectDetail = React.lazy(() =>
  import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail }))
);
const Basketball = React.lazy(() =>
  import('./pages/Basketball').then((m) => ({ default: m.Basketball }))
);
const Contact = React.lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Privacy = React.lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })));
const NotFound = React.lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const RouteFallback: React.FC = () => (
  <div className="min-h-[45vh] flex items-center justify-center text-sm text-[var(--text-muted)]">
    Loading section…
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <RevealPreloader />
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="journey" element={<Journey />} />
                <Route path="projects" element={<Projects />} />
                <Route path="projects/:slug" element={<ProjectDetail />} />
                <Route path="basketball" element={<Basketball />} />
                <Route path="contact" element={<Contact />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
