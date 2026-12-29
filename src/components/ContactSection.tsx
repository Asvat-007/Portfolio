import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MOTION_EASE_EXPO, REVEAL_VIEWPORT } from '../motion/tokens';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pb-28 pt-20 sm:px-8">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: MOTION_EASE_EXPO }}
        className="overflow-hidden rounded-3xl border border-white/10 bg-[#0C0E12] p-7 sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-cyan-400">04 // CONTACT</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Let&apos;s build resilient systems.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to AI systems engineering, backend architecture, and high-impact technical collaborations.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="text-zinc-600">//</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Active @ L2M Labs
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex w-full items-center justify-between gap-3 rounded-xl border border-white/14 bg-[#12161F] px-4 py-3.5 font-mono text-xs text-[#F4F4F6] transition-all duration-150 hover:border-cyan-400/50 hover:bg-[#151A24] active:scale-[0.98] sm:w-auto sm:min-w-[290px]"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>{PROFILE.email}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#090B0F] px-4 py-3.5 font-mono text-xs text-zinc-300 transition-all duration-150 hover:border-white/25 hover:text-white active:scale-[0.98] sm:w-auto sm:min-w-[290px]"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="h-4 w-4 text-zinc-300" />
                <span>github.com/{PROFILE.githubHandle}</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </a>
          </div>
        </div>
      </motion.div>

      <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name} — Engineered with precision.</span>
        <span>VITE · REACT · TS · FRAMER MOTION</span>
      </footer>
    </section>
  );
}
