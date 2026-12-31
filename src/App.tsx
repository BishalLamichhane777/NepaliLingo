import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from './i18n/I18nContext';
import { TopBar } from './components/parchi/TopBar';
import { StyleguidePage } from './pages/StyleguidePage';
import { LandingPlaceholderPage } from './pages/PlaceholderPages';

// Lazy-load the seller dashboard so the landing page stays light on slow mobile data
const LazyDashboard = lazy(() => import('./pages/DashboardPlaceholderPage'));

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-paper text-ink">
            <TopBar />
            <Routes>
              <Route path="/" element={<LandingPlaceholderPage />} />
              <Route path="/styleguide" element={<StyleguidePage />} />
              <Route
                path="/app/*"
                element={
                  <Suspense
                    fallback={
                      <div className="mx-auto max-w-4xl px-4 py-12 text-sm font-semibold text-carbon">
                        Loading...
                      </div>
                    }
                  >
                    <LazyDashboard />
                  </Suspense>
                }
              />
            </Routes>
          </div>
        </BrowserRouter>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
