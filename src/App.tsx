import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { UIProvider } from './context/UIContext';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';

const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((module) => ({ default: module.ProjectDetails }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound }))
);

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      className="shell flex min-h-[60vh] items-center justify-center px-5 py-24 text-sm text-[#111111]/55 sm:px-8"
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <MainLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </UIProvider>
    </BrowserRouter>
  );
}
