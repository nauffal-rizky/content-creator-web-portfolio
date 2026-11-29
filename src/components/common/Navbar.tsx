import React, { useState } from "react";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import { profileData } from "../../data/profile";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Works", path: "/works" },
    { label: "About", path: "/about" },
    { label: "Process", path: "/process" },
    { label: "Contact", path: "/contact" },
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-surface border-b border-white/[0.08] backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <button
          type="button"
          onClick={() => handleLinkClick("/")}
          className="text-left group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-display font-bold text-slate-950 text-sm shadow-sm group-hover:scale-105 transition-transform duration-200">
            NR
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base md:text-lg tracking-tight text-white group-hover:text-amber-400 transition-colors">
              {profileData.name}
            </span>
            <span className="text-[11px] text-slate-400 hidden sm:inline-block tracking-wider uppercase">
              Content Creator · Bogor
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links (Single-line unboxed text) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          {navLinks.map((link) => {
            const isActive =
              currentPath === link.path ||
              (link.path === "/works" && currentPath.startsWith("/works/"));
            return (
              <button
                type="button"
                key={link.path}
                onClick={() => handleLinkClick(link.path)}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 relative hover:text-white ${
                  isActive ? "text-amber-400 font-semibold" : "text-slate-300"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Actions (Get in Touch & Quick CV) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={profileData.cvPath}
            download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
            title="Download Official CV (PDF)"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>CV</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick("/contact")}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0"
          >
            <span>Let's Create</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile & Tablet Menu Hamburger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={profileData.cvPath}
            download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
            className="p-2 text-slate-300 hover:text-white bg-white/[0.05] rounded-lg border border-white/[0.08]"
            aria-label="Download CV"
          >
            <Download className="w-4 h-4 text-amber-400" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="p-2 text-slate-300 hover:text-white bg-white/[0.05] rounded-lg border border-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden glass-surface border-b border-white/[0.08] px-6 py-6 space-y-4 animate-in fade-in duration-150"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-3"
          >
            <button
              type="button"
              onClick={() => handleLinkClick("/")}
              className={`text-left text-base font-medium py-2 transition-colors ${
                currentPath === "/" ? "text-amber-400" : "text-slate-200"
              }`}
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => handleLinkClick(link.path)}
                className={`text-left text-base font-medium py-2 transition-colors ${
                  currentPath === link.path
                    ? "text-amber-400"
                    : "text-slate-200"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick("/contact")}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-slate-950 bg-amber-400 rounded-lg shadow-sm"
            >
              <span>Initiate Project / Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={profileData.cvPath}
              download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] rounded-lg"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Download Verified CV (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
