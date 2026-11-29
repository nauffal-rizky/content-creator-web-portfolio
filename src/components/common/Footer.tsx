import React from "react";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profileData } from "../../data/profile";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#08090D] border-t border-white/[0.08] pt-16 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.06]">
          {/* Brand Info & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center font-display font-bold text-slate-950 text-sm">
                NR
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                {profileData.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {profileData.bioShort}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>North Bogor, West Java, Indonesia · 16152</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-slate-300">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("/")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("/works")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Selected Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("/about")}
                  className="hover:text-amber-400 transition-colors"
                >
                  About & Experience
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("/contact")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Channels & Official CV */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-slate-300">
              Connect & Verify
            </h4>
            <div className="space-y-2.5">
              <a
                href="mailto:nauffal2005@gmail.com"
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] group transition-colors"
              >
                <div className="flex items-center gap-2.5 text-sm text-slate-200">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>nauffal2005@gmail.com</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
              </a>

              <a
                href={profileData.cvPath}
                download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
                className="flex items-center justify-between p-3 rounded-lg bg-amber-400/10 hover:bg-amber-400/15 border border-amber-400/30 group transition-colors"
              >
                <div className="flex items-center gap-2.5 text-sm text-amber-300 font-medium">
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Download Verified CV (PDF)</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-amber-400" />
              </a>
            </div>

            <div className="flex items-center gap-4 pt-1 text-xs text-slate-400">
              <a
                href="https://www.tiktok.com/@2econd.code"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok · @2econd.code
              </a>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <a
                href="https://www.instagram.com/2econd.code"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram · @2econd.code
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Pure editorial unboxed metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Naufal Rizky. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Bogor, Indonesia</span>
            <span aria-hidden="true">·</span>
            <span>Video Production & Creative Strategy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
