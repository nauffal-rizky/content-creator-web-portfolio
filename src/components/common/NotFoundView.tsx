import React from "react";
import { ArrowLeft, Compass } from "lucide-react";

interface NotFoundViewProps {
  requestedPath: string;
  onNavigate: (path: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  requestedPath,
  onNavigate,
}) => {
  return (
    <section className="py-24 md:py-32 max-w-3xl mx-auto px-6 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-400 mx-auto">
        <Compass className="w-7 h-7" />
      </div>

      <div className="space-y-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
          404 · Page Not Found
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
          This frame doesn’t exist.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
          No portfolio page or case study matches{" "}
          <code className="font-mono text-xs text-amber-300 bg-white/[0.06] px-2 py-0.5 rounded">
            {requestedPath}
          </code>
          . Head back home or explore all selected works.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("/works")}
          className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] rounded-xl transition-colors"
        >
          <span>Explore All Works</span>
        </button>
      </div>
    </section>
  );
};
