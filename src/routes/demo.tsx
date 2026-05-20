import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, ChevronLeft, ChevronRight, X, Sparkles, Smartphone, Monitor, Bike } from "lucide-react";

export const Route = createFileRoute("/demo")({
  head: () => ({ meta: [{ title: "Demo guiado — MHouse Burguer" }] }),
  component: DemoTour,
});

type Scene = {
  title: string;
  caption: string;
  device: "phone" | "desktop" | "phone-driver" | "intro";
  url: string;
  badge: string;
  icon: typeof Smartphone;
  duration: number; // ms
};

const SCENES: Scene[] = [
  { title: "MHouse Burguer · experiência completa", caption: "Em 7 cenas você vê o fluxo Cliente → Admin → Cozinha → Motoboy → Cliente. Use ← → para navegar, espaço para pausar.", device: "intro", url: "", badge: "INTRO", icon: Sparkles, duration: 6000 },
  { title: "1. Cliente explora o catálogo 360°", caption: "Em vez de scroll infinito, o cliente gira cada produto, faz swipe estilo Tinder e decide em segundos.", device: "phone", url: "/", badge: "CLIENTE", icon: Smartphone, duration: 8000 },
  { title: "2. Página do produto persuasiva", caption: "Detalhes, ingredientes, avaliações reais, frete por CEP e compra em 1 toque.", device: "phone", url: "/produto/onion-bacon", badge: "CLIENTE", icon: Smartphone, duration: 8000 },
  { title: "3. Checkout imersivo + pagamento", caption: "Pix copia-e-cola, cartão com bandeira detectada e dinheiro com troco. Tudo em uma única tela.", device: "phone", url: "/checkout", badge: "CLIENTE", icon: Smartphone, duration: 8000 },
  { title: "4. Pedido cai no painel do admin", caption: "Dashboard com métricas em tempo real, pedidos com urgência visual e atribuição de motoboy em 2 cliques.", device: "desktop", url: "/admin?tab=pedidos", badge: "ADMIN", icon: Monitor, duration: 9000 },
  { title: "5. Cozinha recebe o card no KDS", caption: "Kitchen Display System com cronômetro por pedido — o cozinheiro só toca em pronto.", device: "desktop", url: "/admin?tab=cozinha", badge: "COZINHA", icon: Monitor, duration: 8000 },
  { title: "6. Motoboy aceita e sai pra entrega", caption: "App mobile-first: aceitar, navegar via Google Maps, confirmar entrega com 1 toque.", device: "phone-driver", url: "/motoboy", badge: "MOTOBOY", icon: Bike, duration: 8000 },
  { title: "7. Cliente acompanha em tempo real", caption: "Mapa ao vivo com a rota do motoboy, status sincronizado e botão de ligar com um toque.", device: "phone", url: "/pedido/o2", badge: "CLIENTE", icon: Smartphone, duration: 8000 },
];

function DemoTour() {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const current = SCENES[scene];

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setScene((s) => (s + 1) % SCENES.length), current.duration);
    return () => clearTimeout(t);
  }, [scene, playing, current.duration]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
      if (e.key === "ArrowRight") setScene((s) => (s + 1) % SCENES.length);
      if (e.key === "ArrowLeft") setScene((s) => (s - 1 + SCENES.length) % SCENES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      {/* Animated bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-background to-background" />
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px]" />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-4 sm:p-6 pt-[env(safe-area-inset-top)]">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" /> Sair do demo
        </Link>
        <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          MHouse Burguer · Demonstração
        </div>
      </div>

      {/* Center stage */}
      <div className="absolute inset-0 flex items-center justify-center px-4 pt-20 pb-32">
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 items-center max-w-6xl w-full">
          {/* Caption */}
          <div className="lg:text-right order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="inline-flex items-center gap-2 px-3 h-7 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] uppercase tracking-widest font-bold">
                  <current.icon className="h-3 w-3" /> {current.badge}
                </div>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-tight text-balance">{current.title}</h2>
                <p className="mt-4 text-muted-foreground max-w-md lg:ml-auto">{current.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Device mockup */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={{ opacity: 0, y: 40, rotateY: 20 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, y: -20, rotateY: -20 }}
              transition={{ duration: 0.5 }}
              className="order-1 lg:order-2 mx-auto"
            >
              {current.device === "intro" ? (
                <div className="w-[min(70vw,560px)] aspect-square rounded-[44px] bg-gradient-to-br from-primary/30 via-charcoal to-accent/20 border border-border/60 shadow-glow grid place-items-center text-center p-10">
                  <div>
                    <Sparkles className="h-14 w-14 text-primary mx-auto" />
                    <h3 className="font-display text-5xl mt-6 text-primary">MHouse</h3>
                    <p className="text-muted-foreground mt-2 uppercase tracking-[0.3em] text-xs">Burguer · demonstração ao vivo</p>
                  </div>
                </div>
              ) : current.device === "desktop" ? (
                <div className="w-[min(70vw,720px)] aspect-[16/10] rounded-2xl bg-charcoal border-[8px] border-charcoal shadow-glow overflow-hidden">
                  <iframe key={current.url} src={current.url} title={current.title} className="w-full h-full bg-background" />
                </div>
              ) : (
                <div className="w-[280px] sm:w-[320px] aspect-[9/19] rounded-[44px] bg-charcoal border-[10px] border-charcoal shadow-glow overflow-hidden relative">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 bg-charcoal rounded-full z-10" />
                  <iframe key={current.url} src={current.url} title={current.title} className="w-full h-full bg-background" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right placeholder for symmetry on desktop */}
          <div className="hidden lg:block order-3" />
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-6 pb-[max(env(safe-area-inset-bottom),1rem)]">
        <div className="mx-auto max-w-3xl rounded-2xl bg-card/80 backdrop-blur border border-border/60 p-3 flex items-center gap-3">
          <button onClick={() => setScene((s) => (s - 1 + SCENES.length) % SCENES.length)} aria-label="Anterior"
            className="h-11 w-11 grid place-items-center rounded-full hover:bg-secondary touch-manipulation">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pausar" : "Tocar"}
            className="h-11 w-11 grid place-items-center rounded-full bg-gradient-ember text-primary-foreground shadow-glow touch-manipulation">
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <button onClick={() => setScene((s) => (s + 1) % SCENES.length)} aria-label="Próximo"
            className="h-11 w-11 grid place-items-center rounded-full hover:bg-secondary touch-manipulation">
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="flex-1 flex gap-1.5 items-center">
            {SCENES.map((_, i) => (
              <button key={i} onClick={() => setScene(i)} aria-label={`Cena ${i + 1}`}
                className={`h-1.5 flex-1 rounded-full transition-all ${i === scene ? "bg-primary" : i < scene ? "bg-primary/50" : "bg-border"}`} />
            ))}
          </div>

          <div className="text-xs text-muted-foreground hidden sm:block tabular-nums">{scene + 1} / {SCENES.length}</div>
        </div>
      </div>
    </div>
  );
}
