import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ScanEye, X } from 'lucide-react';
import { SPRING_DOCK } from '../motion/tokens';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'systems', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

interface LiquidDockProps {
  xrayEnabled: boolean;
  onToggleXray: () => void;
}

/**
 * Fixed centered Liquid Glass floating dock with SVG feDisplacementMap refraction edge,
 * paired with a sleek top-right X-Ray Mode utility toggle.
 */
export function LiquidDock({ xrayEnabled, onToggleXray }: LiquidDockProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* Hidden SVG filter for liquid glass edge refraction */}
      <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0 overflow-hidden">
        <defs>
          <filter id="liquid-glass-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.035"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Top utility bar: Brand micro-tag on left (desktop), Liquid Dock centered, X-Ray Mode top-right */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        {/* Left subtle telemetry mark (hidden on narrow mobile to keep dock centered) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="pointer-events-auto hidden items-center gap-2 rounded-full border border-white/10 bg-[#0C0E12]/75 px-3 py-1.5 font-mono text-[11px] tracking-wider text-zinc-300 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:text-white md:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          <span>ASVAT.SYS</span>
        </a>

        {/* Centered Liquid Glass Floating Dock */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto relative mx-auto flex items-center rounded-full border border-white/12 bg-[#0C0E12]/70 p-1 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl md:mx-0"
          style={{
            WebkitBackdropFilter: 'blur(20px) saturate(155%)',
            backdropFilter: 'blur(20px) saturate(155%)',
          }}
        >
          {/* Subtle SVG feDisplacementMap refraction rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-cyan-300/15 opacity-75"
            style={{ filter: 'url(#liquid-glass-refract)' }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          <ul className="relative flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative rounded-full px-2.5 py-1.5 font-mono text-[11px] tracking-tight transition-colors duration-150 active:scale-[0.97] sm:px-3.5 sm:text-xs ${
                      isActive ? 'text-[#07080A] font-semibold' : 'text-zinc-400 hover:text-[#F4F4F6]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-pill"
                        transition={shouldReduceMotion ? { duration: 0.01 } : SPRING_DOCK}
                        className="absolute inset-0 rounded-full bg-[#F4F4F6] shadow-[0_0_16px_rgba(244,244,246,0.25)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Top-Right X-Ray Mode Toggle */}
        <button
          type="button"
          onClick={onToggleXray}
          aria-pressed={xrayEnabled}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wide backdrop-blur-xl transition-all duration-200 active:scale-[0.97] sm:px-3.5 sm:text-xs ${
            xrayEnabled
              ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.28)]'
              : 'border-white/12 bg-[#0C0E12]/75 text-zinc-300 hover:border-cyan-400/40 hover:text-white'
          }`}
        >
          {xrayEnabled ? (
            <>
              <X className="h-3.5 w-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Exit X-Ray</span>
              <span className="sm:hidden">X-Ray</span>
            </>
          ) : (
            <>
              <ScanEye className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">X-Ray Mode</span>
              <span className="sm:hidden">X-Ray</span>
            </>
          )}
        </button>
      </header>
    </>
  );
}
