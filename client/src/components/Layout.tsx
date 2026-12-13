import Navigation from "./Navigation";
import Footer from "./Footer";
import { useLocation } from "wouter";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const isHome = location === "/";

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
      <main id="main-content" className={`flex-grow ${isHome ? "" : "pt-24 sm:pt-28 lg:pt-32"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
