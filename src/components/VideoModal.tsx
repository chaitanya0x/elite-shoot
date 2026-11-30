import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';
import { formatTimecode } from '../utils/portfolioFilter';

interface VideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onBookSimilar: (category: string) => void;
}

const PREVIEW_DURATION = 15;

export function VideoModal({
  project,
  onClose,
  onBookSimilar,
}: VideoModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setIsPlaying(true);
    setElapsed(0);
    setVideoError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  // Animated cinema preview playback when no external MP4 videoUrl is set
  useEffect(() => {
    if (!project || (project.videoUrl && !videoError)) return;
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.1;
        return next >= PREVIEW_DURATION ? 0 : next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [project, isPlaying, videoError]);

  useEffect(() => {
    if (!project || (project.videoUrl && !videoError)) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 960);
    const h = (canvas.height = 540);
    const progress = elapsed / PREVIEW_DURATION;

    ctx.clearRect(0, 0, w, h);

    // Theme-matched background atmosphere
    const grad = ctx.createRadialGradient(
      w * (0.35 + Math.sin(progress * Math.PI * 2) * 0.15),
      h * 0.45,
      30,
      w * 0.5,
      h * 0.5,
      w * 0.72
    );

    if (project.sceneTheme === 'midnight-street') {
      grad.addColorStop(0, '#3a1a1f');
      grad.addColorStop(0.45, '#141522');
      grad.addColorStop(1, '#060608');
    } else if (project.sceneTheme === 'chronograph-macro') {
      grad.addColorStop(0, '#362d20');
      grad.addColorStop(0.5, '#141414');
      grad.addColorStop(1, '#060606');
    } else {
      grad.addColorStop(0, '#3c2c18');
      grad.addColorStop(0.5, '#15120e');
      grad.addColorStop(1, '#070707');
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Moving camera dolly aperture / light sweep
    const sweepX = w * ((progress * 1.4) % 1.2 - 0.1);
    const sweepGrad = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, h);
    sweepGrad.addColorStop(0, 'rgba(201,169,110,0)');
    sweepGrad.addColorStop(0.5, 'rgba(201,169,110,0.18)');
    sweepGrad.addColorStop(1, 'rgba(201,169,110,0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(0, 0, w, h);

    // Cinema 2.39:1 letterbox bars
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillRect(0, h - 46, w, 46);

    // Center motion reticle & title card
    ctx.strokeStyle = 'rgba(201,169,110,0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(84, 82, w - 168, h - 164);

    // Animated focal ring
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 72 + Math.sin(progress * Math.PI * 4) * 8, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(201,169,110,0.55)';
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(project.title.toUpperCase(), w / 2, h / 2 - 4);

    ctx.fillStyle = '#C9A96E';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `${project.category.toUpperCase()}  ·  ${project.client.toUpperCase()}`,
      w / 2,
      h / 2 + 28
    );

    // Timecode HUD inside cinema frame
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '500 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      `REC  ${formatTimecode(elapsed, PREVIEW_DURATION)}  ·  ${project.aspectLabel}`,
      104,
      h - 62
    );
  }, [project, elapsed, videoError]);

  if (!project) return null;

  const useNativeVideo = Boolean(project.videoUrl) && !videoError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080808]/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#121212] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#C9A96E]">
              {project.category} · {project.aspectLabel}
            </div>
            <h3
              id="video-modal-title"
              className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-white truncate"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Viewport */}
        <div className="relative bg-black aspect-video">
          {useNativeVideo ? (
            <video
              src={project.videoUrl}
              controls
              autoPlay
              playsInline
              onError={() => setVideoError(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="relative w-full h-full">
              <canvas
                ref={canvasRef}
                data-testid="modal-cinema-canvas"
                className="w-full h-full block object-contain"
              />
              {/* Interactive Canvas Playback Controls */}
              <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 py-3 bg-gradient-to-t from-black/90 to-transparent flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                  className="w-9 h-9 flex items-center justify-center bg-[#C9A96E] text-[#080808] hover:bg-[#d8bc86] transition-colors shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setElapsed(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Restart preview"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-white hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <input
                  type="range"
                  aria-label="Seek preview timeline"
                  min={0}
                  max={PREVIEW_DURATION}
                  step={0.1}
                  value={elapsed}
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="flex-1 accent-[#C9A96E] cursor-pointer"
                />

                <span className="text-xs text-white/80 font-mono tabular-nums whitespace-nowrap">
                  {formatTimecode(elapsed, PREVIEW_DURATION)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Project Description & Actions */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-sm text-[#A0A0A0] leading-relaxed">
              {project.shortDescription}
            </p>
            <p className="mt-2 text-xs text-white/60">
              Client: <span className="text-white/90">{project.client}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.instagramUrl && (
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookSimilar(project.category);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A96E] text-[#080808] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#d8bc86] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book Similar Shoot</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
