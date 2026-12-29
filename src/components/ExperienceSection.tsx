import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';
import { MOTION_EASE_EXPO, REVEAL_VIEWPORT } from '../motion/tokens';

interface ExperienceSectionProps {
  xrayEnabled: boolean;
}

export function ExperienceSection({ xrayEnabled }: ExperienceSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/8 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-cyan-400">02 // EXPERIENCE</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Production Engineering
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs leading-relaxed text-zinc-400">
          Shipping transactional backend systems, PostgreSQL schemas, and full-stack operational workflows.
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-white/10 sm:before:left-[15px]">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : idx * 0.1,
              ease: MOTION_EASE_EXPO,
            }}
            className="relative pl-9 sm:pl-12"
          >
            {/* Timeline node */}
            <span
              className={`absolute left-1.5 top-6 h-3 w-3 rounded-full border sm:left-2.5 ${
                exp.current
                  ? 'border-emerald-400 bg-emerald-400/20 shadow-[0_0_12px_rgba(16,185,129,0.6)]'
                  : 'border-white/30 bg-[#0C0E12]'
              }`}
            />

            <div className="rounded-2xl border border-white/10 bg-[#0C0E12] p-6 transition-colors duration-200 hover:border-white/20 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    {exp.company} <span className="text-zinc-500">· {exp.location}</span>
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
                    exp.current
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-white/10 bg-[#12161F] text-zinc-400'
                  }`}
                >
                  {exp.current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{exp.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                {exp.deliverables.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400/80" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {xrayEnabled && (
                <div className="mt-4 rounded-lg border border-cyan-400/30 bg-cyan-950/20 px-3 py-1.5 font-mono text-[11px] text-cyan-200">
                  XRAY://ROLE_ID={exp.id.toUpperCase()} · STACK=[{exp.stack.join(', ')}]
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/8 bg-[#12161F] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
