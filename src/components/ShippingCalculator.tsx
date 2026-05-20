import { useState } from "react";
import { motion } from "motion/react";
import { Truck, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { quoteShipping, type ShippingQuote } from "@/services/shipping.service";

type Props = {
  subtotal?: number;
  onQuote?: (q: ShippingQuote) => void;
};

export function ShippingCalculator({ subtotal = 0, onQuote }: Props) {
  const [cep, setCep] = useState("");
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState<ShippingQuote | null>(null);

  const calc = async () => {
    if (cep.replace(/\D/g, "").length < 8) return;
    setLoading(true);
    const q = await quoteShipping(cep, subtotal);
    setQuote(q);
    onQuote?.(q);
    setLoading(false);
  };

  return (
    <div className="p-4 rounded-2xl border border-border bg-card">
      <h3 className="font-semibold flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Calcular entrega</h3>
      <div className="mt-3 flex gap-2">
        <input
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          placeholder="00000-000"
          inputMode="numeric"
          className="flex-1 h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary"
        />
        <button onClick={calc} disabled={loading} className="rounded-xl bg-primary text-primary-foreground px-5 h-11 font-semibold text-sm shrink-0 disabled:opacity-60 flex items-center gap-1.5">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Calcular"}
        </button>
      </div>

      {quote && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
          {!quote.ok ? (
            <div className="flex items-center gap-2 text-sm text-destructive p-3 rounded-lg bg-destructive/10 border border-destructive/30">
              <AlertCircle className="h-4 w-4 shrink-0" /> {quote.reason}
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <Box label="Taxa" value={quote.price === 0 ? "Grátis" : `R$${quote.price.toFixed(2)}`} accent={quote.price === 0} />
                <Box label="Tempo" value={`${quote.etaMin} min`} />
                <Box label="Distância" value={`${quote.distanceKm.toFixed(1)} km`} />
              </div>
              <p className="text-[11px] text-muted-foreground mt-2 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-accent" /> {quote.address}
              </p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function Box({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-lg bg-secondary p-3">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`font-display text-xl ${accent ? "text-accent" : "text-primary"}`}>{value}</div>
    </div>
  );
}
