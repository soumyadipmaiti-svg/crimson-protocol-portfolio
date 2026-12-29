import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Portfolio from "./pages/Portfolio";

/* The hidden page is only downloaded when someone opens it. */
const RealDeveloper = lazy(() => import("./pages/RealDeveloper"));

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname !== "/the-real-developer") return;
    // Route transition cleanup only; the page handles its own scroll reset.
    document.body.classList.remove("locked", "entering", "entered", "honest-open");
  }, [pathname]);
  return null;
}

function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="mono">LOADING — CRIMSON PROTOCOL</span>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <RouteEffects />
        <Suspense fallback={<RouteLoading />}>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/the-real-developer" element={<RealDeveloper />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
