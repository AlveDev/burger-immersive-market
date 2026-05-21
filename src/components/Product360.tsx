// Product360 — visualização única e nítida do produto com rotação 360°.
// Sem empilhamento de camadas no eixo Z (causava borrão).
// Vapor reativo: acompanha a rotação e respira de forma natural.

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

export function Product360({ src, alt, accent, frames, className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(true);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const yawRaw = useMotionValue(0);
  const pitchRaw = useMotionValue(-6);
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

  const yawAll = useTransform([yaw, breathe], ([y, b]) => (y as number) + (b as number) * 0.4);
  const pitchAll = useTransform([pitch, breathe], ([p, b]) => (p as number) + (b as number) * 0.3);

  const brightness = useTransform(yawAll, (v) => {
    const rad = ((v as number) * Math.PI) / 180;
    return 0.82 + 0.28 * Math.cos(rad);
  });
  const heroFilter = useTransform(brightness, (b) => `brightness(${b}) saturate(1.12)`);
  const shadowScale = useTransform(yawAll, (v) => {
    const rad = ((v as number) * Math.PI) / 180;
    return 0.7 + 0.3 * Math.abs(Math.cos(rad));
  });

  // Steam reage à rotação: inclina junto e suaviza quando o produto vira de lado
  const steamTilt = useTransform(yawAll, (v) => Math.sin(((v as number) * Math.PI) / 180) * 14);
  const steamOpacity = useTransform(yawAll, (v) => {
    const rad = ((v as number) * Math.PI) / 180;
    return 0.35 + 0.35 * Math.abs(Math.cos(rad));
  });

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

      {/* Palco 3D — apenas uma camada nítida */}
      <motion.div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          rotateY: yawAll,
          rotateX: pitchAll,
        }}
      >
        <motion.img
          src={currentSrc}
          alt={alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain pointer-events-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]"
          style={{ filter: heroFilter as unknown as string, willChange: "transform, filter" }}
        />
      </motion.div>

      {/* Vapor reativo à rotação */}
      <Steam tilt={steamTilt} opacity={steamOpacity} />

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

// Vapor natural — três fluxos com timings, escalas e deslocamentos diferentes.
// Aumenta opacidade e brilho para ficar visível mesmo durante a rotação.
function Steam({ tilt, opacity }: { tilt: any; opacity: any }) {
  const wisps = [
    { delay: 0,   dur: 4.0, x: -14, w: 18, h: 64, blur: "blur-xl" },
    { delay: 0.6, dur: 4.6, x: 0,   w: 26, h: 80, blur: "blur-2xl" },
    { delay: 1.4, dur: 3.6, x: 16,  w: 16, h: 58, blur: "blur-xl" },
    { delay: 2.0, dur: 4.2, x: -4,  w: 14, h: 52, blur: "blur-lg" },
  ];
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 mix-blend-screen"
      style={{ rotate: tilt, opacity, transformOrigin: "50% 100%" }}
    >
      <div className="relative h-24 w-40">
        {wisps.map((w, i) => (
          <motion.span
            key={i}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-white ${w.blur}`}
            style={{ width: w.w, height: w.h, x: w.x }}
            initial={{ y: 10, opacity: 0, scaleY: 0.6, scaleX: 0.85 }}
            animate={{
              y: [0, -52, -110],
              opacity: [0, 0.85, 0],
              scaleY: [0.6, 1.15, 1.5],
              scaleX: [0.85, 1.2, 1.7],
            }}
            transition={{ duration: w.dur, repeat: Infinity, delay: w.delay, ease: "easeOut" }}
          />
        ))}
      </div>
    </motion.div>
  );
}

