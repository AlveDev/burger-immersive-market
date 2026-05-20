import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import { X, Flame, Star, Plus, RotateCcw, ArrowRight } from "lucide-react";
import { burgers, type Burger } from "@/lib/burgers";
import { useStore } from "@/lib/store";
import { Product360 } from "./Product360";

type Action = "like" | "pass";

export function SwipeCatalog() {
  const onAdd = useStore((s) => s.addToCart);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const deck = burgers.filter((b) => b.category === "Burguers").slice(0, 8);
  const current = deck[index % deck.length];
  const next = deck[(index + 1) % deck.length];

  const handle = (action: Action) => {
    if (action === "like") {
      setLiked((l) => [...l, current.id]);
      onAdd(current);
    }
    setIndex((i) => i + 1);
  };

  const reset = () => { setIndex(0); setLiked([]); };

  return (
    <div className="relative w-full max-w-md mx-auto select-none">
      <div className="absolute -inset-x-10 -bottom-10 h-40 bg-gradient-fire blur-2xl pointer-events-none" />

      <div className="relative h-[560px] perspective-deep">
        <motion.div
          key={`bg-${next.id}-${index}`}
          initial={{ scale: 0.9, y: 30, opacity: 0.5 }}
          animate={{ scale: 0.94, y: 18, opacity: 0.75 }}
          className="absolute inset-0"
        >
          <CardFace burger={next} dim />
        </motion.div>

        <AnimatePresence mode="popLayout">
          <SwipeCard key={`${current.id}-${index}`} burger={current} onDecide={handle} />
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-5">
        <ControlButton onClick={() => handle("pass")} variant="pass" label="Passar">
          <X className="h-6 w-6" strokeWidth={3} />
        </ControlButton>
        <ControlButton onClick={reset} variant="ghost" label="Recomeçar">
          <RotateCcw className="h-5 w-5" />
        </ControlButton>
        <ControlButton onClick={() => handle("like")} variant="like" label="Adicionar">
          <Plus className="h-7 w-7" strokeWidth={3} />
        </ControlButton>
      </div>

      <div className="mt-4 text-center text-xs text-muted-foreground">
        Arraste para os lados · gire o produto · toque para ver detalhes · <span className="text-primary font-semibold">{liked.length}</span> adicionados
      </div>
    </div>
  );
}

function SwipeCard({ burger, onDecide }: { burger: Burger; onDecide: (a: Action) => void }) {
  const navigate = useNavigate();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-22, 0, 22]);
  const likeOp = useTransform(x, [40, 160], [0, 1]);
  const passOp = useTransform(x, [-160, -40], [1, 0]);

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        if (info.offset.x > 140) onDecide("like");
        else if (info.offset.x < -140) onDecide("pass");
      }}
      initial={{ scale: 0.95, opacity: 0, y: 12 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{
        x: x.get() > 0 ? 520 : -520,
        rotate: x.get() > 0 ? 30 : -30,
        opacity: 0,
        transition: { duration: 0.35 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="absolute inset-0"
    >
      <CardFace burger={burger} interactive />
      <motion.div style={{ opacity: likeOp }} className="absolute top-8 left-8 px-3 py-1 rounded-md border-2 border-accent text-accent font-display text-2xl rotate-[-14deg] bg-background/60 backdrop-blur pointer-events-none">
        QUERO!
      </motion.div>
      <motion.div style={{ opacity: passOp }} className="absolute top-8 right-8 px-3 py-1 rounded-md border-2 border-destructive text-destructive font-display text-2xl rotate-[14deg] bg-background/60 backdrop-blur pointer-events-none">
        PASSA
      </motion.div>
      <button
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => { e.stopPropagation(); navigate({ to: "/produto/$id", params: { id: burger.id } }); }}
        className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 h-10 text-xs font-bold uppercase tracking-wider shadow-glow hover:scale-105 transition-transform z-20 touch-manipulation"
      >
        Ver detalhes <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}

function CardFace({ burger, dim = false, interactive = false }: { burger: Burger; dim?: boolean; interactive?: boolean }) {
  return (
    <div
      className="relative h-full w-full rounded-3xl overflow-hidden shadow-card preserve-3d border border-border/50"
      style={{
        background: `radial-gradient(circle at 50% 0%, ${burger.accent}30, transparent 60%), linear-gradient(180deg, oklch(0.22 0.03 50), oklch(0.13 0.02 50))`,
      }}
    >
      {interactive && !dim ? (
        <div className="absolute inset-0 p-8">
          <Product360 src={burger.image} alt={burger.name} accent={burger.accent} className="h-[60%]" />
        </div>
      ) : (
        <>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full blur-3xl opacity-60" style={{ background: burger.accent }} />
          <img
            src={burger.image}
            alt={burger.name}
            className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[78%] w-auto object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] animate-float pointer-events-none"
            style={{ filter: dim ? "brightness(0.7)" : "none" }}
          />
        </>
      )}
      {burger.tag && (
        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-background/70 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border/60 pointer-events-none">
          <Flame className="h-3 w-3 text-primary" />
          {burger.tag}
        </div>
      )}
      <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-background/70 backdrop-blur px-3 py-1 text-xs font-semibold border border-border/60 pointer-events-none">
        <Star className="h-3 w-3 fill-accent text-accent" />
        {burger.rating.toFixed(1)}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 pt-20 bg-gradient-to-t from-charcoal via-charcoal/95 to-transparent pointer-events-none">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-3xl text-cream leading-tight">{burger.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{burger.tagline}</p>
          </div>
          <div className="text-right">
            <div className="font-display text-3xl text-primary leading-none">R${burger.price}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{burger.calories} kcal</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlButton({ children, onClick, variant, label }: {
  children: React.ReactNode; onClick: () => void; variant: "like" | "pass" | "ghost"; label: string;
}) {
  const styles = {
    like: "h-16 w-16 bg-gradient-ember text-primary-foreground shadow-glow hover:scale-105",
    pass: "h-14 w-14 bg-card border border-border text-destructive hover:border-destructive/60",
    ghost: "h-12 w-12 bg-card/50 border border-border/40 text-muted-foreground hover:text-foreground",
  }[variant];
  return (
    <button onClick={onClick} aria-label={label} className={`rounded-full grid place-items-center transition-all active:scale-95 touch-manipulation ${styles}`}>
      {children}
    </button>
  );
}
