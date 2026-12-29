import { motion, useReducedMotion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolio';
import { MOTION_EASE_EXPO, REVEAL_VIEWPORT } from '../motion/tokens';

export function AchievementsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/8 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-widest text-cyan-400">03 // ACHIEVEMENTS &amp; RESEARCH</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Recognition &amp; Core CS
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs leading-relaxed text-zinc-400">
          Competitive hackathons, peer-reviewed publication, and algorithmic problem solving.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item, idx) => {
          const isEmerald = item.accent === 'emerald';
          return (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.07,
                ease: MOTION_EASE_EXPO,
              }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0E12] p-5 transition-colors duration-200 hover:border-white/20"
            >
              <div>
                <span
                  className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                    isEmerald
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                  }`}
                >
                  {item.metric}
                </span>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#F4F4F6]">
                  {item.title}
                </h3>

                <p className="mt-1 font-mono text-[11px] text-zinc-500">{item.context}</p>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
