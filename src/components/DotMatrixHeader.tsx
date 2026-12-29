import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MOTION_EASE_EXPO } from '../motion/tokens';

interface DotMatrixHeaderProps {
  type: 'consensus' | 'routing' | 'erp' | 'vision';
  code: string;
}

const COLS = 20;
const ROWS = 6;

/**
 * Scroll-triggered Dot Matrix Reveal header.
 * Resolves from a monochrome dot-matrix lattice into a crisp architectural schematic.
 */
export function DotMatrixHeader({ type, code }: DotMatrixHeaderProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  const resolved = shouldReduceMotion || isInView;

  return (
    <div
      ref={ref}
      className="relative h-36 w-full overflow-hidden rounded-xl border border-white/8 bg-[#080A0E]"
    >
      {/* Monochrome Dot-Matrix Grid Layer (dissolves out on scroll reveal) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: resolved ? 0.14 : 0.9 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: MOTION_EASE_EXPO }}
        className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-6 gap-1.5 p-3"
      >
        {Array.from({ length: COLS * ROWS }).map((_, idx) => {
          const col = idx % COLS;
          const row = Math.floor(idx / COLS);
          const delay = shouldReduceMotion ? 0 : col * 0.022 + row * 0.015;
          return (
            <motion.span
              key={idx}
              initial={{ scale: 1, opacity: 0.55 }}
              animate={
                resolved
                  ? { scale: 0.45, opacity: 0.25 }
                  : { scale: 1, opacity: 0.55 }
              }
              transition={{ duration: 0.45, delay, ease: MOTION_EASE_EXPO }}
              className="m-auto h-1 w-1 rounded-full bg-zinc-400"
            />
          );
        })}
      </motion.div>

      {/* Sharp Architectural Schematic Layer (resolves in cleanly) */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(4px)' }}
        animate={
          resolved
            ? { opacity: 1, filter: 'blur(0px)' }
            : { opacity: 0, filter: 'blur(4px)' }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.65,
          delay: shouldReduceMotion ? 0 : 0.18,
          ease: MOTION_EASE_EXPO,
        }}
        className="relative z-10 flex h-full w-full items-center justify-center px-5"
      >
        <ArchitecturalSchematic type={type} />
      </motion.div>

      {/* Top-left subtle node tag */}
      <div className="pointer-events-none absolute left-3 top-2.5 z-20 flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-zinc-500">
        <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
        <span>{code} // SCHEMATIC</span>
      </div>
    </div>
  );
}

function ArchitecturalSchematic({ type }: { type: DotMatrixHeaderProps['type'] }) {
  if (type === 'consensus') {
    return (
      <svg viewBox="0 0 360 96" className="h-full w-full max-w-[360px]" aria-hidden="true">
        {/* 4 Platform inputs -> ScrapingGuard -> Ollama Consensus */}
        <g stroke="rgba(244,244,246,0.22)" strokeWidth="1" fill="none">
          <path d="M 52 20 L 130 48" />
          <path d="M 52 39 L 130 48" />
          <path d="M 52 57 L 130 48" />
          <path d="M 52 76 L 130 48" />
          <path d="M 206 48 L 266 48" stroke="#22D3EE" strokeDasharray="3 3" />
        </g>
        {['YT', 'RD', 'IG', 'FB'].map((lbl, i) => (
          <g key={lbl} transform={`translate(16, ${12 + i * 19})`}>
            <rect width="36" height="14" rx="3" fill="#0F131A" stroke="rgba(244,244,246,0.18)" />
            <text x="18" y="10" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontFamily="JetBrains Mono">
              {lbl}
            </text>
          </g>
        ))}
        <rect x="130" y="30" width="76" height="36" rx="5" fill="#10151E" stroke="rgba(34,211,238,0.45)" />
        <text x="168" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="8" fontFamily="JetBrains Mono">
          ScrapingGuard
        </text>
        <text x="168" y="57" textAnchor="middle" fill="#22D3EE" fontSize="7" fontFamily="JetBrains Mono">
          Playwright Pool
        </text>
        <rect x="266" y="30" width="78" height="36" rx="5" fill="#0D1615" stroke="rgba(16,185,129,0.5)" />
        <text x="305" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="8" fontFamily="JetBrains Mono">
          llama3.2
        </text>
        <text x="305" y="57" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="JetBrains Mono">
          CONSENSUS OK
        </text>
      </svg>
    );
  }

  if (type === 'routing') {
    return (
      <svg viewBox="0 0 320 96" className="h-full w-full max-w-[320px]" aria-hidden="true">
        <g stroke="rgba(244,244,246,0.2)" strokeWidth="1" fill="none">
          <path d="M 86 48 L 132 48" />
          <path d="M 192 48 L 236 28" stroke="#10B981" />
          <path d="M 192 48 L 236 68" stroke="#22D3EE" />
        </g>
        <rect x="14" y="32" width="72" height="32" rx="4" fill="#0F131A" stroke="rgba(244,244,246,0.2)" />
        <text x="50" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="7.5" fontFamily="JetBrains Mono">
          WAKE + OPTIC
        </text>
        <text x="50" y="57" textAnchor="middle" fill="#9CA3AF" fontSize="6.5" fontFamily="JetBrains Mono">
          App Scanner
        </text>
        <rect x="132" y="31" width="60" height="34" rx="5" fill="#10151E" stroke="rgba(244,244,246,0.35)" />
        <text x="162" y="51" textAnchor="middle" fill="#F4F4F6" fontSize="8" fontFamily="JetBrains Mono">
          ROUTER
        </text>
        <rect x="236" y="14" width="72" height="26" rx="4" fill="#0D1615" stroke="rgba(16,185,129,0.5)" />
        <text x="272" y="30" textAnchor="middle" fill="#10B981" fontSize="7.5" fontFamily="JetBrains Mono">
          Ollama 3.2
        </text>
        <rect x="236" y="56" width="72" height="26" rx="4" fill="#0D151B" stroke="rgba(34,211,238,0.5)" />
        <text x="272" y="72" textAnchor="middle" fill="#22D3EE" fontSize="7" fontFamily="JetBrains Mono">
          Gemini 3.1
        </text>
      </svg>
    );
  }

  if (type === 'erp') {
    return (
      <svg viewBox="0 0 320 96" className="h-full w-full max-w-[320px]" aria-hidden="true">
        <g stroke="rgba(244,244,246,0.22)" strokeWidth="1" fill="none">
          <path d="M 80 48 L 112 48" stroke="#22D3EE" />
          <path d="M 192 48 L 224 48" stroke="#10B981" />
        </g>
        <rect x="12" y="32" width="68" height="32" rx="4" fill="#0F131A" stroke="rgba(244,244,246,0.22)" />
        <text x="46" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="7.5" fontFamily="JetBrains Mono">
          INDENT/PO
        </text>
        <text x="46" y="56" textAnchor="middle" fill="#9CA3AF" fontSize="6.5" fontFamily="JetBrains Mono">
          Identity Hub
        </text>
        <rect x="112" y="28" width="80" height="40" rx="5" fill="#10151E" stroke="rgba(34,211,238,0.45)" />
        <text x="152" y="45" textAnchor="middle" fill="#F4F4F6" fontSize="7.5" fontFamily="JetBrains Mono">
          GST ENGINE
        </text>
        <text x="152" y="57" textAnchor="middle" fill="#22D3EE" fontSize="6.5" fontFamily="JetBrains Mono">
          CGST/SGST · IGST
        </text>
        <rect x="224" y="32" width="82" height="32" rx="4" fill="#0D1615" stroke="rgba(16,185,129,0.5)" />
        <text x="265" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="7.5" fontFamily="JetBrains Mono">
          GRN + PDF
        </text>
        <text x="265" y="56" textAnchor="middle" fill="#10B981" fontSize="6.5" fontFamily="JetBrains Mono">
          PostgreSQL
        </text>
      </svg>
    );
  }

  // vision (De-Disabled)
  return (
    <svg viewBox="0 0 360 96" className="h-full w-full max-w-[360px]" aria-hidden="true">
      <g stroke="rgba(34,211,238,0.35)" strokeWidth="1" fill="none">
        <circle cx="80" cy="48" r="24" strokeDasharray="3 3" />
        <circle cx="80" cy="48" r="10" stroke="rgba(16,185,129,0.7)" />
        <path d="M 104 48 L 154 48" stroke="#22D3EE" />
        <path d="M 234 48 L 274 48" stroke="#10B981" />
      </g>
      <text x="80" y="84" textAnchor="middle" fill="#9CA3AF" fontSize="6.5" fontFamily="JetBrains Mono">
        WEBCAM POSE
      </text>
      <rect x="154" y="30" width="80" height="36" rx="5" fill="#10151E" stroke="rgba(34,211,238,0.45)" />
      <text x="194" y="46" textAnchor="middle" fill="#F4F4F6" fontSize="7.5" fontFamily="JetBrains Mono">
        OpenCV Vector
      </text>
      <text x="194" y="57" textAnchor="middle" fill="#22D3EE" fontSize="6.5" fontFamily="JetBrains Mono">
        Jitter Filter
      </text>
      <rect x="274" y="30" width="70" height="36" rx="5" fill="#0D1615" stroke="rgba(16,185,129,0.55)" />
      <text x="309" y="46" textAnchor="middle" fill="#10B981" fontSize="7.5" fontFamily="JetBrains Mono">
        1ST PRIZE
      </text>
      <text x="309" y="57" textAnchor="middle" fill="#F4F4F6" fontSize="6.5" fontFamily="JetBrains Mono">
        120+ Teams
      </text>
    </svg>
  );
}
