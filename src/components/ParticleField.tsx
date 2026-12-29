import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, ScanLine } from "lucide-react";
import { XRAY_TELEMETRY } from "../data/portfolio";

const { cos, sin, PI } = Math;
const tau = 2 * PI;

export function ParticleField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  const [scan, setScan] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    let frame = 0,
      last = 0,
      visible = false;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const pointer = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    };
    // Cache the angles around the tube. Each row follows a silky strand.
    const rows = 156,
      cols = 410;
    const angles = Array.from({ length: rows }, (_, i) => (i * tau) / rows);
    const cx = angles.map((a) => cos(a)),
      sy = angles.map((a) => sin(a));
    function draw(now: number) {
      if (playing) frame = requestAnimationFrame(draw);
      if (last && now - last < 32) return;
      if (last) phase.current += Math.min(now - last, 60) * 0.00032;
      last = now;
      const t = phase.current;
      x += (tx - x) * 0.065;
      y += (ty - y) * 0.065;
      const size = el.width;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(size * 0.5, size * 0.5);
      ctx.scale(size / 600, size / 600);
      ctx.rotate(-0.53 + x * 0.3 + 0.13 * sin(t * 0.7));
      ctx.globalCompositeOperation = "lighter";
      const tilt = 0.75 + 0.14 * cos(t * 0.55) + y * 0.55;
      const ct = cos(tilt),
        st = sin(tilt);
      for (let i = 0; i < cols; i++) {
        const u = (tau * i) / cols;
        const a = cos(u),
          b = sin(u);
        const R = 166 + 13 * sin(3 * u + t) + 7 * cos(5 * u - t);
        const h = 53 * sin(2 * u + t * 0.8 + 0.4) + 21 * cos(3 * u - t);
        const r = 73 + 17 * cos(3 * u - t * 0.6);
        const twist = 2 * u + t + 0.65 * sin(3 * u - t);
        const c = cos(twist),
          s = sin(twist);
        const color = 0.5 + 0.5 * cos(u - t * 0.45 + 1);
        ctx.fillStyle = scan
          ? "#5df3ff"
          : "rgb(" +
            Math.round(102 + 85 * color) +
            "," +
            Math.round(101 + 32 * color) +
            ",255)";
        for (let j = 0; j < rows; j++) {
          const v = cx[j] * c - sy[j] * s,
            w = cx[j] * s + sy[j] * c;
          const radius = R + r * v;
          const z = h + r * w;
          const depth = (radius * b * st + z * ct) / 300;
          const scale = 1 + depth * 0.12;
          const dot = (1.27 + 0.53 * depth + 0.34 * cx[(j * 9) % rows]) * scale;
          ctx.globalAlpha = 0.46 + 0.23 * depth + 0.16 * sy[(j * 7) % rows];
          ctx.fillRect(
            radius * a * scale,
            (radius * b * ct - z * st) * scale,
            dot,
            dot,
          );
        }
      }
      ctx.restore();
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.min(
        1350,
        Math.round(el.clientWidth * Math.max(1.5, devicePixelRatio)),
      );
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(el);
    resize.observe(el);
    if (playing) window.addEventListener("pointermove", pointer);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", pointer);
    };
  }, [playing, scan]);

  return (
    <div className="field">
      <canvas ref={canvas} aria-hidden="true" />
      {scan && (
        <div className="telemetry">
          {XRAY_TELEMETRY.map((item) => (
            <div key={item.label}>
              <b>{item.label}</b>
              {item.value}
            </div>
          ))}
        </div>
      )}
      <div className="controls">
        <button
          title="X-ray system details"
          aria-label="X-ray system details"
          aria-pressed={scan}
          onClick={() => setScan(!scan)}
        >
          <ScanLine />
        </button>
        <button
          aria-label={playing ? "Pause animation" : "Play animation"}
          title={playing ? "Pause animation" : "Play animation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
    </div>
  );
}
