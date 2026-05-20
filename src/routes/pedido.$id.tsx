import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ChefHat, Bike, Home, Receipt, Star, MapPin, Clock, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";

const LiveMap = lazy(() => import("@/components/LiveMap").then((m) => ({ default: m.LiveMap })));

export const Route = createFileRoute("/pedido/$id")({
  head: () => ({ meta: [{ title: "Acompanhamento — MHouse" }] }),
  component: OrderTracking,
});

const STEPS = [
  { key: "Recebido", icon: Receipt, label: "Recebido" },
  { key: "Preparando", icon: ChefHat, label: "Preparo" },
  { key: "Pronto", icon: CheckCircle2, label: "Pronto" },
  { key: "Em rota", icon: Bike, label: "Em rota" },
  { key: "Entregue", icon: Home, label: "Entregue" },
] as const;

function OrderTracking() {
  const { id } = Route.useParams();
  const order = useStore((s) => s.orders.find((o) => o.id === id));
  const driver = useStore((s) => order?.driverId ? s.drivers.find((d) => d.id === order.driverId) : null);
  const settings = useStore((s) => s.settings);
  const rate = useStore((s) => s.rateOrder);
  const [rating, setRating] = useState(0);
  const [, force] = useState(0);

  useEffect(() => {
    const t = setInterval(() => force((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="text-center py-24">
          <h1 className="font-display text-4xl">Pedido não encontrado</h1>
          <Link to="/" className="text-primary mt-4 inline-block">Voltar</Link>
        </div>
      </div>
    );
  }

  const currentStepIndex = STEPS.findIndex((s) => s.key === order.status);
  const elapsedMin = Math.floor((Date.now() - order.createdAt) / 60000);
  const etaMin = Math.max(0, order.estimatedMin - elapsedMin);
  const destination = order.destination ?? { lat: settings.storeLat + 0.012, lng: settings.storeLng + 0.008 };

  return (
    <div className="min-h-screen bg-background pb-[env(safe-area-inset-bottom)]">
      <Header />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="inline-flex h-16 w-16 rounded-full bg-gradient-ember items-center justify-center shadow-glow mb-4">
            <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-5xl">Pedido confirmado!</h1>
          <p className="text-muted-foreground mt-2">
            Código <span className="text-primary font-semibold">{order.code}</span> · estimativa de {etaMin > 0 ? `${etaMin} min` : "chegando!"}
          </p>
        </motion.div>

        <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 mb-6">
          <div className="flex items-start justify-between">
            {STEPS.map((s, i) => {
              const active = i <= currentStepIndex;
              const isCurrent = i === currentStepIndex;
              return (
                <div key={s.key} className="flex-1 flex flex-col items-center relative">
                  {i > 0 && <div className={`absolute right-1/2 top-5 h-0.5 w-full ${i <= currentStepIndex ? "bg-primary" : "bg-border"}`} />}
                  <motion.div
                    animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className={`relative z-10 h-10 w-10 rounded-full grid place-items-center ${active ? "bg-gradient-ember text-primary-foreground shadow-glow" : "bg-secondary text-muted-foreground"}`}
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.div>
                  <span className={`mt-2 text-[10px] sm:text-xs text-center uppercase tracking-wider ${active ? "" : "text-muted-foreground"}`}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {order.status === "Em rota" && driver && (
          <div className="mb-6">
            <Suspense fallback={<div className="h-64 rounded-2xl bg-card border border-border grid place-items-center text-muted-foreground text-sm">Carregando mapa...</div>}>
              <LiveMap
                store={{ lat: settings.storeLat, lng: settings.storeLng }}
                destination={destination}
                speedSec={Math.max(20, etaMin * 60)}
                className="h-72"
              />
            </Suspense>
          </div>
        )}

        {driver && (order.status === "Em rota" || order.status === "Entregue") && (
          <div className="rounded-2xl border border-border bg-card p-5 mb-6 flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-gradient-ember grid place-items-center font-display text-xl text-primary-foreground">{driver.name[0]}</div>
            <div className="flex-1">
              <div className="font-semibold">{driver.name}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
                <Bike className="h-3 w-3" /> {driver.vehicle} · {driver.plate}
                <Star className="h-3 w-3 fill-accent text-accent" /> {driver.rating}
              </div>
            </div>
            <a href={`tel:${driver.phone.replace(/\D/g, "")}`} className="h-11 w-11 rounded-full bg-primary text-primary-foreground grid place-items-center">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        )}

        <div className="rounded-2xl border border-border bg-card p-6 mb-6">
          <h3 className="font-display text-xl mb-4">Itens do pedido</h3>
          <div className="space-y-3">
            {order.items.map((i) => (
              <div key={i.id} className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg grid place-items-center" style={{ background: `radial-gradient(circle, ${i.burger.accent}40, transparent)` }}>
                  <img src={i.burger.image} alt="" className="h-11 w-11 object-contain" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">{i.qty}× {i.burger.name}</div>
                  {i.notes && <div className="text-xs text-muted-foreground">Obs: {i.notes}</div>}
                </div>
                <div className="font-semibold">R${(i.qty * i.burger.price).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-4 pt-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>R${order.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Entrega</span><span>R${order.shipping.toFixed(2)}</span></div>
            {order.changeFor && <div className="flex justify-between"><span className="text-muted-foreground">Troco para</span><span>R${order.changeFor.toFixed(2)}</span></div>}
            <div className="flex justify-between font-semibold pt-2 border-t border-border mt-2">
              <span>Total</span><span className="font-display text-2xl text-primary">R${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 mb-6">
          <h3 className="font-semibold flex items-center gap-2 mb-2"><MapPin className="h-4 w-4 text-primary" />Entregando em</h3>
          <p className="text-sm text-muted-foreground">{order.customer.address}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
            <Clock className="h-3 w-3" /> Pedido feito há {elapsedMin} min · Pagamento {order.payment}{order.paymentStatus === "paid" ? " ✓" : " (pendente)"}
          </p>
        </div>

        {order.status === "Entregue" && (
          <div className="rounded-2xl border border-border bg-card p-6 text-center">
            <h3 className="font-display text-2xl">Como foi sua experiência?</h3>
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <button key={i} onClick={() => { setRating(i + 1); rate(order.id, i + 1); }} className="transition-transform hover:scale-110 touch-manipulation p-1">
                  <Star className={`h-9 w-9 ${i < (order.rating ?? rating) ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                </button>
              ))}
            </div>
            {order.rating && <p className="text-sm text-primary mt-3">Obrigado pela sua avaliação! 🔥</p>}
          </div>
        )}

        <div className="mt-8 flex gap-3">
          <Link to="/" className="flex-1 rounded-full border border-border min-h-12 grid place-items-center text-sm font-semibold">Voltar ao cardápio</Link>
          <Link to="/conta" className="flex-1 rounded-full bg-primary text-primary-foreground min-h-12 grid place-items-center text-sm font-semibold">Meus pedidos</Link>
        </div>
      </div>
    </div>
  );
}
