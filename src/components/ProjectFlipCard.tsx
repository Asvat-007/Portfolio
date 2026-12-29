import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Cpu, Github, RotateCw, Undo2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { MOTION_EASE_EXPO, REVEAL_VIEWPORT, SPRING_CARD_FLIP } from '../motion/tokens';
import { DotMatrixHeader } from './DotMatrixHeader';

interface ProjectFlipCardProps {
  project: ProjectItem;
  index: number;
  xrayEnabled: boolean;
}

/**
 * Interactive 3D Bento project card.
 * Front: Dot Matrix architectural header, title, 1-line impact, primary tech tags.
 * Back: Deep architectural breakdown, pipeline highlights, and GitHub/demo links.
 */
export function ProjectFlipCard({ project, index, xrayEnabled }: ProjectFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const spanClass = project.bentoSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

  const handleToggle = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: MOTION_EASE_EXPO,
      }}
      className={`${spanClass} perspective-1200`}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${project.title} — ${isFlipped ? 'show summary' : 'inspect architecture'}`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className="group relative h-full min-h-[415px] w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={shouldReduceMotion ? { duration: 0.01 } : SPRING_CARD_FLIP}
          className="preserve-3d relative h-full min-h-[415px] w-full"
        >
          {/* FRONT FACE */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0E12] p-5 transition-colors duration-200 group-hover:border-white/20 sm:p-6">
            <div>
              <DotMatrixHeader type={project.diagramType} code={project.code} />

              <div className="mt-5 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F6] sm:text-2xl">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <span className="font-mono text-xs text-zinc-500">
                        // {project.subtitle}
                      </span>
                    )}
                  </div>
                </div>

                {project.badge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {project.badge}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {project.impact}
              </p>

              {/* X-Ray revealed inline telemetry */}
              {xrayEnabled && (
                <div className="mt-3 rounded-lg border border-cyan-400/35 bg-cyan-950/25 px-3 py-1.5 font-mono text-[11px] text-cyan-200">
                  <span className="text-cyan-400">XRAY://</span>
                  {project.telemetrySpec.protocol} · {project.telemetrySpec.latencyOrScale}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/8 bg-[#12161F] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300/90 transition-transform duration-200 group-hover:translate-x-0.5">
                <span>Inspect</span>
                <RotateCw className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-[#0A0D12] p-5 shadow-[0_0_40px_-15px_rgba(34,211,238,0.18)] sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{project.code} // ARCHITECTURE</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                  <Undo2 className="h-3 w-3" />
                  <span>Flip back</span>
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F4F6]">
                {project.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                {project.architectureSummary}
              </p>

              <ul className="mt-4 space-y-2">
                {project.pipelineHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-400">
                    <span className="mt-0.5 font-mono text-[10px] text-cyan-400">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 space-y-3 border-t border-white/8 pt-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                <span>{project.telemetrySpec.runtime}</span>
                <span className="text-emerald-400">{project.telemetrySpec.protocol}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#12161F] px-3 py-1.5 font-mono text-xs text-[#F4F4F6] transition-colors hover:border-cyan-400/50 hover:text-cyan-200 active:scale-[0.98]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Asvat-007</span>
                  <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                </a>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 hover:underline"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
