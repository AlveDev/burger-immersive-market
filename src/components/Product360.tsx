// Product360 v2 — profundidade 3D real via empilhamento de camadas no eixo Z.
// Cada camada é a mesma imagem com translateZ diferente, criando volume.
// Em rotação vertical (~90°/270°) a "espessura" do sanduíche aparece.
// No topo (0°) o produto respira com leve bob/tilt — vida, não papel.

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { RotateCw } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  accent: string;
  frames?: string[];
  className?: string;
};

// Stack denso de camadas finas no eixo Z — vira um "bloco" sólido visto de lado.
// Camadas das pontas ficam mais escuras/saturadas pra simular sombreamento de borda.
const SLICE_COUNT = 19;
const SLICE_DEPTH = 56; // ± px no eixo Z
const SLICES = Array.from({ length: SLICE_COUNT }, (_, i) => {
  const t = i / (SLICE_COUNT - 1); // 0..1
  const z = (t - 0.5) * 2 * SLICE_DEPTH; // -56..+56
  const edge = Math.abs(t - 0.5) * 2; // 0 centro, 1 borda
  return {
    z,
    scale: 1 - edge * 0.04,
    opacity: i === Math.floor(SLICE_COUNT / 2) ? 1 : 0.32 + (1 - edge) * 0.35,
    bright: 0.55 + (1 - edge) * 0.45, // bordas mais escuras
  };
});

export function Product360({ src, alt, accent, frames, className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(true);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  // Motion values reais — sem re-render por frame
  const yawRaw = useMotionValue(0);   // horizontal drag
  const pitchRaw = useMotionValue(-6); // vertical drag (default levemente inclinado)
  const yaw = useSpring(yawRaw, { stiffness: 90, damping: 18, mass: 0.7 });
  const pitch = useSpring(pitchRaw, { stiffness: 90, damping: 20, mass: 0.7 });

  // Respiração quando parado
  const breathe = useMotionValue(0);
  useEffect(() => {
    let raf = 0; const t0 = performance.now();
    const tick = () => {
      const t = (performance.now() - t0) / 1000;
      breathe.set(Math.sin(t * 1.4) * 3);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [breathe]);

  // Composição: yaw + breath, pitch + bob
  const yawAll = useTransform([yaw, breathe], ([y, b]) => (y as number) + (b as number) * 0.4);
  const pitchAll = useTransform([pitch, breathe], ([p, b]) => (p as number) + (b as number) * 0.3);

  // Brilho/sombra reagindo ao yaw
  const brightness = useTransform(yawAll, (v) => {
    const rad = ((v as number) * Math.PI) / 180;
    return 0.82 + 0.28 * Math.cos(rad);
  });
  const heroFilter = useTransform(brightness, (b) => `brightness(${b}) saturate(1.12)`);
  const shadowScale = useTransform(yawAll, (v) => {
    const rad = ((v as number) * Math.PI) / 180;
    return 0.7 + 0.3 * Math.abs(Math.cos(rad));
  });

  // Frame mode: bind discreta
  const [frameIdx, setFrameIdx] = useState(0);
  useEffect(() => {
    if (!frames) return;
    const unsub = yaw.on("change", (v) => {
      const n = ((v % 360) + 360) % 360;
      setFrameIdx(Math.floor((n / 360) * frames.length) % frames.length);
    });
    return () => unsub();
  }, [frames, yaw]);

  const onStart = useCallback((x: number, y: number) => {
    dragging.current = true;
    last.current = { x, y };
    setShowHint(false);
  }, []);

  const onMove = useCallback((x: number, y: number) => {
    if (!dragging.current) return;
    const dx = x - last.current.x;
    const dy = y - last.current.y;
    last.current = { x, y };
    yawRaw.set(yawRaw.get() + dx * 0.65);
    // pitch limitado entre -45 e 45 para nunca virar de cabeça pra baixo
    const next = Math.max(-45, Math.min(45, pitchRaw.get() + dy * 0.45));
    pitchRaw.set(next);
  }, [yawRaw, pitchRaw]);

  const onEnd = useCallback(() => { dragging.current = false; }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 4500);
    return () => clearTimeout(t);
  }, []);

  const currentSrc = frames ? frames[frameIdx] : src;

  return (
    <div
      ref={wrapRef}
      className={`relative touch-none select-none cursor-grab active:cursor-grabbing perspective-deep ${className}`}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); onStart(e.clientX, e.clientY); }}
      onPointerMove={(e) => onMove(e.clientX, e.clientY)}
      onPointerUp={onEnd}
      onPointerCancel={onEnd}
      onPointerLeave={onEnd}
    >
      {/* Halo */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3/4 w-3/4 rounded-full blur-3xl opacity-60 pointer-events-none"
        style={{ background: accent }}
      />

      {/* Sombra projetada no chão */}
      <motion.div
        className="absolute left-1/2 bottom-6 -translate-x-1/2 h-6 w-3/5 rounded-[50%] bg-black/55 blur-xl pointer-events-none"
        style={{ scaleX: shadowScale, opacity: shadowScale }}
      />

      {/* Palco 3D */}
      <motion.div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          rotateY: yawAll,
          rotateX: pitchAll,
        }}
      >
        {SLICES.map((s, i) => (
          <motion.img
            key={i}
            src={currentSrc}
            alt={i === Math.floor(SLICE_COUNT / 2) ? alt : ""}
            draggable={false}
            aria-hidden={i !== Math.floor(SLICE_COUNT / 2)}
            className="absolute inset-0 h-full w-full object-contain pointer-events-none"
            style={{
              transform: `translateZ(${s.z}px) scale(${s.scale})`,
              opacity: s.opacity,
              filter: `brightness(${s.bright}) saturate(1.08)`,
              willChange: "transform, opacity, filter",
              backfaceVisibility: "hidden",
            }}
          />
        ))}
        {/* Camada principal com sombra interna pra reforçar volume */}
        <motion.img
          src={currentSrc}
          alt=""
          aria-hidden
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain pointer-events-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]"
          style={{ filter: heroFilter as unknown as string, willChange: "transform, filter" }}
        />
      </motion.div>

      {/* Vapor/steam — vida em cima do produto */}
      <Steam />


      {/* Selo 360 */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3 h-8 rounded-full bg-background/70 backdrop-blur border border-border/60 text-[10px] uppercase tracking-widest font-bold pointer-events-none">
        <RotateCw className="h-3 w-3 text-primary" /> 360°
      </div>

      {showHint && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.2, 0.8, 1] }}
          className="absolute inset-x-0 top-6 text-center text-xs text-foreground/70 pointer-events-none uppercase tracking-widest"
        >
          ← arraste · gire · incline ↕
        </motion.div>
      )}
    </div>
  );
}

// Vapor/steam — três traços subindo, dão sensação de produto quente e vivo
function Steam() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2 flex gap-3 opacity-60 mix-blend-screen">
      {[0, 0.6, 1.2].map((d, i) => (
        <motion.span
          key={i}
          initial={{ y: 10, opacity: 0, scale: 0.9 }}
          animate={{ y: [-2, -38, -64], opacity: [0, 0.55, 0], scale: [0.9, 1.15, 1.4] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: d, ease: "easeOut" }}
          className="block h-10 w-3 rounded-full bg-white/70 blur-md"
        />
      ))}
    </div>
  );
}

