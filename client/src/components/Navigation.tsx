import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Lightbulb, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import iedcLogo from "@assets/IEDC_Logo_1753773593525.png";
import iemLogo from "@assets/iem_logo_1754317566104.png";
import uemLogo from "@assets/uem_logo_1754317566102.png";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { InstallAppButton } from "@/components/InstallAppButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "People", path: "/people" },
  { name: "Achievements", path: "/innovation/achievements" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
];

const innovationSubItems = [
  { name: "Research Verticals", path: "/research-verticals" },
  { name: "Sponsored Research", path: "/innovation/grants" },
  { name: "Projects", path: "/innovation/projects" },
  { name: "Patents", path: "/innovation/patents" },
  { name: "Publications", path: "/innovation/publications" },
  { name: "Start-ups", path: "/innovation/startups" },
  { name: "Consultancy", path: "/consultancy" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [mobileHoveredPath, setMobileHoveredPath] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownTimeoutRef = React.useRef<NodeJS.Timeout>();
  const isDropdownOpenRef = React.useRef(false);

  const handleDropdownEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setIsDropdownOpen(true);
    isDropdownOpenRef.current = true;
    setHoveredPath("/innovation");
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
      isDropdownOpenRef.current = false;
      setHoveredPath(null);
    }, 200);
  };

  const handleNavLeave = () => {
    setTimeout(() => {
      if (!isDropdownOpenRef.current) {
        setHoveredPath(null);
      }
    }, 50);
  };

  const renderNavItem = (item: { name: string; path: string }) => {
    const isActive = location === item.path;
    const isHovered = hoveredPath === item.path;
    const showPill = isHovered || (isActive && !hoveredPath);

    return (
      <Link key={item.path} href={item.path}>
        <div
          className="relative px-2.5 xl:px-4 py-2 rounded-full cursor-pointer transition-colors duration-300 whitespace-nowrap"
          onMouseEnter={() => {
            setHoveredPath(item.path);
            if (isDropdownOpenRef.current) {
              setIsDropdownOpen(false);
              isDropdownOpenRef.current = false;
            }
          }}
        >
          {showPill && (
            <motion.div
              layoutId="nav-pill"
              className="absolute inset-0 bg-white/20 dark:bg-black/20 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-md rounded-full pointer-events-none"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 text-sm xl:text-base font-bold transition-colors ${isActive || isHovered
              ? "text-blue-700 font-extrabold"
              : "text-gray-900 dark:text-gray-100"
              }`}
          >
            {item.name}
          </span>
        </div>
      </Link>
    );
  };

  const renderMobileNavItem = (item: { name: string; path: string }, isSubItem = false) => {
    const isActive = location === item.path;
    const isHovered = mobileHoveredPath === item.path;
    const showPill = isHovered || (isActive && !mobileHoveredPath);

    return (
      <Link
        key={item.path}
        href={item.path}
        onClick={() => setMobileMenuOpen(false)}
        onMouseEnter={() => setMobileHoveredPath(item.path)}
        onFocus={() => setMobileHoveredPath(item.path)}
        onTouchStart={() => setMobileHoveredPath(item.path)}
        className={`relative block rounded-full transition-colors ${
          isSubItem ? "px-3.5 py-2 text-sm" : "px-4 py-2.5 text-base"
        }`}
      >
        {showPill && (
          <motion.div
            layoutId="mobile-nav-pill"
            className="absolute inset-0 bg-white/60 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-md rounded-full pointer-events-none"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        <span
          className={`relative z-10 transition-colors ${
            isActive || isHovered
              ? isSubItem
                ? "text-blue-700 font-bold"
                : "text-blue-700 font-extrabold"
              : isSubItem
                ? "text-slate-700 font-semibold"
                : "text-slate-800 font-bold"
          }`}
        >
          {item.name}
        </span>
      </Link>
    );
  };

  const activeSubItem = innovationSubItems.find(
    (subItem) =>
      location === subItem.path ||
      (subItem.path === "/innovation/publications" &&
        location.startsWith("/innovation/publications"))
  );
  const dropdownLabel = activeSubItem ? activeSubItem.name : "Innovation & Research";

  const isDropdownActive =
    (location.startsWith("/innovation") && location !== "/innovation/achievements") ||
    location === "/consultancy" ||
    location === "/research-verticals";
  const isDropdownHovered = hoveredPath === "/innovation";
  const showDropdownPill = isDropdownHovered || (isDropdownActive && !hoveredPath);

  const isHome = location === "/";

  return (
    <motion.nav
      initial={isHome ? { y: -200 } : { y: 0 }}
      animate={{ y: 0 }}
      transition={{
        delay: isHome ? 2.6 : 0,
        type: "spring",
        stiffness: 80,
        damping: 15
      }}
      className={`mx-2 sm:mx-4 xl:mx-auto max-w-7xl backdrop-blur-md border border-blue-900/30 transition-all duration-500 shadow-[0_0_50px_rgba(30,58,138,0.8)] overflow-hidden ${isHome
        ? "bg-white rounded-b-[1.75rem] sm:rounded-b-[2.5rem] rounded-t-none mt-0 border-t-0"
        : "bg-white/90 rounded-2xl mt-1 sm:mt-2"
        }`}
    >
      <div className="px-3 sm:px-6 lg:px-6 xl:px-10 py-1">
        <div className="relative flex justify-between items-center h-16 sm:h-[72px] lg:h-20">
          {/* IEM Logo - Left */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center" aria-label="IEDC IEM Home">
              <img
                src={iemLogo}
                alt="IEM Logo"
                className="h-10 sm:h-14 lg:h-16 xl:h-20 w-auto object-contain"
              />
            </Link>
          </div>

          {/* IEDC ECE Logo - Center (Phone browsers only) */}
          <div className="md:hidden absolute left-1/2 -translate-x-1/2 flex-shrink-0">
            <Link href="/" className="flex items-center" aria-label="IEDC ECE Home">
              <img
                src={iedcLogo}
                alt="IEDC ECE Logo"
                className="h-11 sm:h-14 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation (iPad landscape 1024px+ and Desktop) */}
          <div className="hidden lg:block">
            <div
              className="ml-3 xl:ml-8 flex items-center space-x-0.5 xl:space-x-2"
              onMouseLeave={handleNavLeave}
            >
              {/* Home, About, People */}
              {navigationItems.slice(0, 3).map(renderNavItem)}

              {/* Innovation & Research Dropdown */}
              <div
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
                  <DropdownMenuTrigger className="relative px-2.5 xl:px-4 py-2 rounded-full cursor-pointer transition-colors duration-300 flex items-center outline-none whitespace-nowrap">
                    {showDropdownPill && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white/20 dark:bg-black/20 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-md rounded-full pointer-events-none"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span
                      className={`relative z-10 text-sm xl:text-base font-bold flex items-center transition-colors ${isDropdownActive || isDropdownHovered
                        ? "text-blue-700 font-extrabold"
                        : "text-gray-900 dark:text-gray-100"
                        }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={dropdownLabel}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="inline-block"
                        >
                          {dropdownLabel}
                        </motion.span>
                      </AnimatePresence>
                      <ChevronDown className="ml-1 h-4 w-4 shrink-0" />
                    </span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="bg-white/95 backdrop-blur-xl border-slate-200 shadow-xl rounded-xl"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {innovationSubItems.map((subItem) => {
                      const isSubActive =
                        location === subItem.path ||
                        (subItem.path === "/innovation/publications" &&
                          location.startsWith("/innovation/publications"));

                      return (
                        <DropdownMenuItem
                          key={subItem.path}
                          asChild
                          className={`hover:bg-blue-50 rounded-lg cursor-pointer ${
                            isSubActive ? "bg-blue-50/80" : ""
                          }`}
                        >
                          <Link
                            href={subItem.path}
                            onClick={() => setIsDropdownOpen(false)}
                            className={`w-full ${
                              isSubActive
                                ? "font-bold text-blue-700"
                                : "font-medium text-slate-800"
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Achievements, Events, Gallery */}
              {navigationItems.slice(3).map(renderNavItem)}
            </div>
          </div>

          {/* UEM Logo - Right (Desktop & iPad landscape) */}
          <div className="hidden lg:block flex-shrink-0">
            <div className="flex items-center">
              <img
                src={uemLogo}
                alt="UEM Logo"
                className="h-12 xl:h-16 w-auto object-contain"
              />
            </div>
          </div>

          {/* Mobile & Tablet Portrait controls (Phone & iPad portrait <1024px) */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-3">
            <img
              src={uemLogo}
              alt="UEM Logo"
              className="h-9 sm:h-12 w-auto object-contain"
            />
            <Sheet
              open={mobileMenuOpen}
              onOpenChange={(open) => {
                setMobileMenuOpen(open);
                if (!open) setMobileHoveredPath(null);
              }}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="iedc-gray h-11 w-11 rounded-xl hover:bg-blue-50"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 sm:w-80 bg-white/95 backdrop-blur-xl border-l border-slate-200 text-slate-900 overflow-y-auto">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>Main navigation links for IEDC ECE</SheetDescription>
                </SheetHeader>
                <div
                  className="flex flex-col space-y-2 mt-8 pb-8"
                  onMouseLeave={() => setMobileHoveredPath(null)}
                >
                  {/* Home, About, People */}
                  {navigationItems.slice(0, 3).map((item) => renderMobileNavItem(item))}

                  {/* Innovation & Research Section for Mobile & iPad */}
                  <div className="px-3 py-2">
                    <div
                      className={`text-base font-bold mb-2 px-1 transition-colors ${
                        isDropdownActive ? "text-blue-700" : "text-slate-900"
                      }`}
                    >
                      Innovation &amp; Research
                    </div>
                    <div className="pl-3 space-y-1 border-l-2 border-blue-200">
                      {innovationSubItems.map((subItem) => renderMobileNavItem(subItem, true))}
                    </div>
                  </div>

                  {/* Achievements, Events, Gallery */}
                  {navigationItems.slice(3).map((item) => renderMobileNavItem(item))}
                  <div className="pt-4 mt-2 border-t border-slate-200">
                    <InstallAppButton
                      variant="drawer"
                      onAction={() => setMobileMenuOpen(false)}
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Extended Navy Blue Marquee Section */}
      <div className="bg-blue-900 py-1.5 w-full relative z-50">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee text-white text-xs sm:text-sm font-semibold tracking-wider">
            Welcome to the Innovation and Entrepreneurship Development Center, Department of ECE, IEM SALTLAKE, KOLKATA.
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
