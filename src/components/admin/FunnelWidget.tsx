// Funil de conversão da jornada de compra (mock) — pensado para marketing.
// Em produção, os números viriam de analytics + eventos do carrinho/checkout.
import { motion } from "motion/react";
import { Eye, MousePointerClick, ShoppingCart, CreditCard, Sparkles } from "lucide-react";

type Step = { i: typeof Eye; label: string; value: number; accent: string };

export function FunnelWidget({ ordersToday }: { ordersToday: number }) {
  // Reverse-engineer plausíveis taxas a partir do nº de pedidos
  const pagos = Math.max(ordersToday, 1);
  const checkout = Math.round(pagos / 0.72);
  const carrinho = Math.round(checkout / 0.65);
  const produto = Math.round(carrinho / 0.42);
  const visitas = Math.round(produto / 0.55);

  const steps: Step[] = [
    { i: Eye, label: "Visitas ao site", value: visitas, accent: "oklch(0.72 0.04 80)" },
    { i: MousePointerClick, label: "Viu o produto", value: produto, accent: "oklch(0.82 0.18 88)" },
    { i: ShoppingCart, label: "Adicionou ao carrinho", value: carrinho, accent: "oklch(0.68 0.21 38)" },
    { i: CreditCard, label: "Iniciou checkout", value: checkout, accent: "oklch(0.62 0.21 25)" },
    { i: Sparkles, label: "Pedido pago", value: pagos, accent: "oklch(0.7 0.18 145)" },
  ];

  const max = steps[0].value;
  const overall = pagos / max;

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold">Funil de conversão</h3>
          <p className="text-xs text-muted-foreground">Jornada visita → pagamento (hoje)</p>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl text-primary">{(overall * 100).toFixed(1)}%</div>
          <div className="text-[11px] text-muted-foreground">conversão total</div>
        </div>
      </div>
      <div className="space-y-2.5">
        {steps.map((s, i) => {
          const pct = s.value / max;
          const stepConv = i === 0 ? 1 : s.value / steps[i - 1].value;
          return (
            <div key={s.label}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="inline-flex items-center gap-1.5 text-foreground"><s.i className="h-3.5 w-3.5" style={{ color: s.accent }} /> {s.label}</span>
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground tabular-nums">{s.value.toLocaleString("pt-BR")}</span>
                  {i > 0 && <span className="ml-2 text-[10px] uppercase tracking-widest">{(stepConv * 100).toFixed(0)}%</span>}
                </span>
              </div>
              <div className="h-7 rounded-md bg-secondary/60 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct * 100}%` }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                  className="h-full rounded-md"
                  style={{ background: `linear-gradient(90deg, ${s.accent}, color-mix(in oklab, ${s.accent} 55%, transparent))` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
