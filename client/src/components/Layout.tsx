import { useEffect, useRef } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

function getFallbackBackPath(pathname: string): string {
  if (pathname.startsWith("/events/")) return "/events";
  if (pathname.startsWith("/innovation/publications/")) return "/innovation/publications";
  return "/";
}

export default function Layout({ children }: LayoutProps) {
  const [location, setLocation] = useLocation();
  const isHome = location === "/";
  const historyStackRef = useRef<string[]>([]);
  const lastLocationRef = useRef<string>(location);
  const navigatingBackRef = useRef<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (lastLocationRef.current !== location) {
      if (!navigatingBackRef.current) {
        historyStackRef.current.push(lastLocationRef.current);
      }
      navigatingBackRef.current = false;
      lastLocationRef.current = location;
    }
  }, [location]);

  const handleBack = () => {
    if (historyStackRef.current.length > 0) {
      const prev = historyStackRef.current.pop()!;
      navigatingBackRef.current = true;
      setLocation(prev);
      return;
    }
    setLocation(getFallbackBackPath(location));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-900 focus:text-white focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <div className={`fixed top-0 left-0 right-0 z-50 pb-2 pointer-events-none ${isHome ? "pt-0" : "pt-2 sm:pt-4"}`}>
        <div className="pointer-events-auto">
          <Navigation />
        </div>
      </div>
      <main id="main-content" className={`flex-grow ${isHome ? "" : "pt-[118px] sm:pt-[142px] lg:pt-[150px]"}`}>
        {!isHome && (
          <div className="bg-white/95 border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center">
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back to previous page"
                className="inline-flex items-center gap-2 px-3 py-1.5 -ml-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50/80 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Back</span>
              </button>
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
