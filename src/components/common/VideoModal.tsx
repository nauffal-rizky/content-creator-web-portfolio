import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  ExternalLink,
  FolderOpen,
  Film,
  FileText,
} from "lucide-react";
import { Project } from "../../types";

interface VideoModalProps {
  project: Project | null;
  initialIndex?: number;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  project,
  initialIndex = 0,
  onClose,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(25);
  const [activeItemIndex, setActiveItemIndex] = useState(initialIndex);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveItemIndex(initialIndex);
    setIsPlaying(true);
    setProgress(25);
  }, [project?.id, initialIndex]);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  const mediaItems =
    project?.mediaItems && project.mediaItems.length > 0
      ? project.mediaItems
      : project?.embedUrl || project?.externalUrl
        ? [
            {
              label: project.title,
              url: project.externalUrl || "",
              embedUrl: project.embedUrl,
              kind: (project.videoType === "design" ? "folder" : "video") as
                | "video"
                | "folder"
                | "document",
            },
          ]
        : [];

  const activeItem = mediaItems[activeItemIndex] || null;
  const hasRealEmbed = Boolean(activeItem?.embedUrl);

  // Simulate playback ticker only when showing fallback preview without real Drive embed
  useEffect(() => {
    if (!isPlaying || hasRealEmbed) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying, hasRealEmbed]);

  if (!project) return null;

  const isVertical = project.aspectRatio === "9:16";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div
        ref={modalRef}
        className={`relative z-10 w-full max-h-[92vh] bg-[#0E1018] border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col ${
          isVertical && activeItem?.kind !== "folder" ? "max-w-md" : "max-w-4xl"
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#121520]">
          <div className="min-w-0">
            <h3
              id="video-modal-title"
              className="font-display font-bold text-white text-base md:text-lg truncate"
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5 truncate">
              <span className="truncate">{project.client}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums shrink-0">
                {project.year}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(activeItem?.url || project.externalUrl) && (
              <a
                href={activeItem?.url || project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Multi-item switcher (e.g. Story Motion Graphics 01 / 02 / 03) */}
        {mediaItems.length > 1 && (
          <div className="px-6 py-2.5 bg-[#0B0D14] border-b border-white/[0.06] flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] text-slate-400 mr-1 whitespace-nowrap shrink-0">
              Select Clip:
            </span>
            {mediaItems.map((item, idx) => (
              <button
                key={item.url}
                type="button"
                onClick={() => setActiveItemIndex(idx)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  idx === activeItemIndex
                    ? "bg-amber-400 text-slate-950 font-semibold"
                    : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* Media Display Area */}
        <div className="relative bg-black flex items-center justify-center overflow-hidden">
          {hasRealEmbed && activeItem?.embedUrl ? (
            <div
              className={`w-full relative bg-[#090A0F] ${
                isVertical && activeItem.kind !== "folder"
                  ? "aspect-[9/16] max-h-[62vh]"
                  : "aspect-video max-h-[62vh]"
              }`}
            >
              <iframe
                key={activeItem.embedUrl}
                src={activeItem.embedUrl}
                title={activeItem.label}
                allow="autoplay; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div
              ref={playerContainerRef}
              className={`w-full relative ${isVertical ? "aspect-[9/16] max-h-[62vh]" : "aspect-video"}`}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                decoding="async"
                className="w-full h-full object-cover"
              />

              {/* Scrim overlay for controls legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Center Play Overlay Icon */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
                  aria-label="Play video"
                >
                  <Play className="w-7 h-7 fill-slate-950 ml-1" />
                </button>
              )}

              {/* Custom Interactive Player Controls */}
              <div className="absolute bottom-0 inset-x-0 p-4 space-y-2 pointer-events-auto">
                <div
                  className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pos = (e.clientX - rect.left) / rect.width;
                    setProgress(Math.round(pos * 100));
                  }}
                >
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 hover:text-amber-400 transition-colors"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-white" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setProgress(0)}
                      className="p-1.5 hover:text-amber-400 transition-colors"
                      aria-label="Restart video"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 hover:text-amber-400 transition-colors"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 text-red-400" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                    <span className="font-mono tabular-nums text-[11px] text-slate-300">
                      00:{progress < 10 ? `0${progress}` : progress} / 01:20
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-slate-300 font-mono bg-white/[0.1] px-2 py-0.5 rounded">
                      {project.videoType?.toUpperCase() || "REEL"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (document.fullscreenElement) {
                          document.exitFullscreen().catch(() => {});
                        } else {
                          playerContainerRef.current
                            ?.requestFullscreen()
                            .catch(() => {});
                        }
                      }}
                      className="p-1.5 hover:text-amber-400 transition-colors"
                      aria-label="Toggle Fullscreen"
                    >
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Description & Direct Drive Link */}
        <div className="p-5 bg-[#10131D] text-xs text-slate-400 space-y-3 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="leading-relaxed text-slate-300">{project.summary}</p>
            {(activeItem?.url || project.externalUrl) && (
              <a
                href={activeItem?.url || project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                {activeItem?.kind === "folder" ? (
                  <FolderOpen className="w-3.5 h-3.5" />
                ) : activeItem?.kind === "document" ? (
                  <FileText className="w-3.5 h-3.5" />
                ) : (
                  <Film className="w-3.5 h-3.5" />
                )}
                <span>Open in Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-[11px] text-slate-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
