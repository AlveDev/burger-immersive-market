// Perfil completo do cliente com histórico, gastos, segmento (RFM-lite) e
// itens favoritos — pensado para marketing/CRM.
import { motion, AnimatePresence } from "motion/react";
import { X, Phone, MapPin, Mail, TrendingUp, Calendar, Award, Heart } from "lucide-react";
import type { Customer, Order } from "@/data/types";

type Props = { customer: Customer | null; orders: Order[]; onClose: () => void };

export function CustomerProfileDrawer({ customer, orders, onClose }: Props) {
  if (!customer) {
    return (
      <AnimatePresence>{null}</AnimatePresence>
    );
  }
  const cOrders = orders.filter((o) => o.customer.id === customer.id);
  const spent = cOrders.reduce((a, o) => a + o.total, 0);
  const aov = cOrders.length ? spent / cOrders.length : 0;
  const last = cOrders[0]?.createdAt;
  const daysSince = last ? Math.floor((Date.now() - last) / 86400000) : null;
  const ageDays = Math.floor((Date.now() - customer.createdAt) / 86400000);

  // Favorito por nº de pedidos
  const counts: Record<string, number> = {};
  cOrders.forEach((o) => o.items.forEach((i) => { counts[i.burger.name] = (counts[i.burger.name] ?? 0) + i.qty; }));
  const fav = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

  // Segmento simples (RFM-lite)
  let segment = "Novo";
  let segColor = "bg-secondary text-foreground";
  if (cOrders.length >= 8 || spent >= 400) { segment = "VIP"; segColor = "bg-primary text-primary-foreground"; }
  else if (cOrders.length >= 3) { segment = "Recorrente"; segColor = "bg-accent/30 text-accent"; }
  else if (daysSince !== null && daysSince > 30) { segment = "Em risco"; segColor = "bg-destructive/20 text-destructive"; }

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
      <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] z-50 bg-card border-l border-border overflow-y-auto">
        <div className="sticky top-0 bg-card/90 backdrop-blur border-b border-border p-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-ember grid place-items-center font-display text-xl text-primary-foreground">{customer.name[0]}</div>
            <div>
              <h3 className="font-display text-xl leading-tight">{customer.name}</h3>
              <span className={`inline-block mt-1 text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${segColor}`}>{segment}</span>
            </div>
          </div>
          <button onClick={onClose} aria-label="Fechar" className="h-9 w-9 rounded-full hover:bg-secondary grid place-items-center"><X className="h-4 w-4" /></button>
        </div>

        <div className="p-5 space-y-5">
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" />{customer.phone}</div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" />{customer.email}</div>
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5" />{customer.address}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><Calendar className="h-3 w-3" />Cliente há {ageDays} dias</div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Metric label="Pedidos" value={cOrders.length.toString()} />
            <Metric label="LTV" value={`R$${spent.toFixed(0)}`} />
            <Metric label="Ticket médio" value={`R$${aov.toFixed(0)}`} />
            <Metric label="Última compra" value={daysSince === null ? "—" : `${daysSince}d`} />
            <Metric label="Frequência" value={cOrders.length && ageDays ? `${(cOrders.length / Math.max(1, ageDays / 30)).toFixed(1)}/mês` : "—"} />
            <Metric label="Cashback (2%)" value={`R$${(spent * 0.02).toFixed(0)}`} />
          </div>

          {fav && (
            <div className="rounded-2xl border border-border bg-secondary/40 p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/15 grid place-items-center text-primary"><Heart className="h-4 w-4" /></div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Item favorito</div>
                <div className="font-semibold text-sm">{fav[0]} <span className="text-muted-foreground font-normal">· {fav[1]}x</span></div>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-sm mb-3 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> Histórico de pedidos</h4>
            <div className="space-y-2">
              {cOrders.length === 0 && <p className="text-xs text-muted-foreground">Sem pedidos ainda.</p>}
              {cOrders.map((o) => (
                <div key={o.id} className="rounded-xl border border-border bg-background p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-sm">{o.code} <span className="text-[10px] text-muted-foreground uppercase tracking-widest ml-1">{o.status}</span></div>
                    <div className="text-[11px] text-muted-foreground truncate">{o.items.map((i) => `${i.qty}× ${i.burger.name}`).join(" · ")}</div>
                  </div>
                  <div className="font-display text-lg text-primary">R${o.total.toFixed(0)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <a href={`https://wa.me/${customer.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex-1 h-10 rounded-full bg-accent text-accent-foreground text-sm font-semibold grid place-items-center">WhatsApp</a>
            <button className="flex-1 h-10 rounded-full border border-border text-sm font-semibold inline-flex items-center justify-center gap-2"><Award className="h-4 w-4 text-primary" /> Enviar cupom</button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <div className="font-display text-lg leading-none">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
