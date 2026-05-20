// Modal de pagamento simulado — Pix, Cartão e Dinheiro
// Animações + fluxo realista. Em produção, chamar gateway via service.

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Copy, X, Loader2, QrCode, CreditCard, Wallet } from "lucide-react";
import type { PaymentMethod } from "@/data/types";

type Props = {
  open: boolean;
  method: PaymentMethod;
  total: number;
  onClose: () => void;
  onConfirmed: (extra?: { changeFor?: number }) => void;
};

export function PaymentModal({ open, method, total, onClose, onConfirmed }: Props) {
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-charcoal/85 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
      >
        <motion.div
          initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", damping: 24, stiffness: 240 }}
          className="w-full sm:max-w-md bg-card rounded-t-3xl sm:rounded-3xl border border-border shadow-card max-h-[92vh] overflow-y-auto pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-card z-10">
            <div className="flex items-center gap-2">
              {method === "Pix" && <QrCode className="h-5 w-5 text-primary" />}
              {method === "Cartão" && <CreditCard className="h-5 w-5 text-primary" />}
              {method === "Dinheiro" && <Wallet className="h-5 w-5 text-primary" />}
              <h2 className="font-display text-2xl">Pagar com {method}</h2>
            </div>
            <button onClick={onClose} aria-label="Fechar" className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary">
              <X className="h-5 w-5" />
            </button>
          </div>

          {method === "Pix" && <PixContent total={total} onConfirmed={() => onConfirmed()} />}
          {method === "Cartão" && <CardContent total={total} onConfirmed={() => onConfirmed()} />}
          {method === "Dinheiro" && <CashContent total={total} onConfirmed={(c) => onConfirmed({ changeFor: c })} />}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function PixContent({ total, onConfirmed }: { total: number; onConfirmed: () => void }) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const pixCode = `00020126${Date.now().toString().slice(-8)}5204000053039865802BR5915MHOUSE BURGUER6009SAOPAULO62070503***630476A1`;

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pixCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const confirm = () => {
    setConfirming(true);
    setTimeout(onConfirmed, 1400);
  };

  const mm = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
  const ss = (secondsLeft % 60).toString().padStart(2, "0");

  return (
    <div className="p-5 space-y-5">
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-5 text-center">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Total a pagar</div>
        <div className="font-display text-5xl text-primary mt-1">R${total.toFixed(2)}</div>
        <div className="text-xs text-muted-foreground mt-2">Aprovação instantânea · Expira em {mm}:{ss}</div>
      </div>

      {/* QR Code mockado */}
      <div className="mx-auto w-52 h-52 grid place-items-center bg-cream rounded-2xl p-3">
        <FakeQR />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-muted-foreground">Pix copia e cola</label>
        <div className="mt-1 flex gap-2">
          <code className="flex-1 text-[10px] bg-background border border-border rounded-xl p-3 break-all font-mono">{pixCode}</code>
          <button onClick={copy} className="rounded-xl bg-primary text-primary-foreground px-4 text-sm font-semibold flex items-center gap-1.5 shrink-0">
            {copied ? <><CheckCircle2 className="h-4 w-4" />Copiado</> : <><Copy className="h-4 w-4" />Copiar</>}
          </button>
        </div>
      </div>

      <button
        onClick={confirm}
        disabled={confirming}
        className="w-full rounded-full bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow disabled:opacity-70 flex items-center justify-center gap-2"
      >
        {confirming ? <><Loader2 className="h-4 w-4 animate-spin" />Confirmando pagamento...</> : "Já paguei — confirmar pedido"}
      </button>
      <p className="text-[11px] text-muted-foreground text-center">Em produção, integre PagSeguro / Mercado Pago / Stripe.</p>
    </div>
  );
}

function CardContent({ total, onConfirmed }: { total: number; onConfirmed: () => void }) {
  const [card, setCard] = useState("");
  const [name, setName] = useState("");
  const [exp, setExp] = useState("");
  const [cvv, setCvv] = useState("");
  const [parcelas, setParcelas] = useState(1);
  const [processing, setProcessing] = useState(false);

  const brand = detectBrand(card);
  const valid = luhn(card.replace(/\s/g, "")) && name.length > 2 && exp.length >= 4 && cvv.length >= 3;

  const submit = () => {
    setProcessing(true);
    setTimeout(onConfirmed, 1800);
  };

  return (
    <div className="p-5 space-y-4">
      <CardPreview number={card} name={name} exp={exp} brand={brand} />

      <Field label="Número do cartão" value={card} onChange={(v) => setCard(formatCard(v))} placeholder="0000 0000 0000 0000" inputMode="numeric" />
      <Field label="Nome impresso" value={name} onChange={setName} placeholder="JOÃO SILVA" autoCapitalize="characters" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Validade" value={exp} onChange={(v) => setExp(formatExp(v))} placeholder="MM/AA" inputMode="numeric" />
        <Field label="CVV" value={cvv} onChange={(v) => setCvv(v.replace(/\D/g, "").slice(0, 4))} placeholder="123" inputMode="numeric" />
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-muted-foreground">Parcelas</label>
        <select value={parcelas} onChange={(e) => setParcelas(+e.target.value)} className="mt-1 w-full h-11 rounded-xl bg-background border border-border px-4 text-sm">
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}x de R${(total / n).toFixed(2)} {n === 1 ? "sem juros" : "(sem juros)"}</option>
          ))}
        </select>
      </div>

      <button
        onClick={submit}
        disabled={!valid || processing}
        className="w-full rounded-full bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {processing ? <><Loader2 className="h-4 w-4 animate-spin" />Processando...</> : `Pagar R$${total.toFixed(2)}`}
      </button>
    </div>
  );
}

function CashContent({ total, onConfirmed }: { total: number; onConfirmed: (changeFor?: number) => void }) {
  const [changeFor, setChangeFor] = useState<string>("");
  return (
    <div className="p-5 space-y-5">
      <div className="bg-secondary/40 rounded-2xl p-5 text-center">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Total a pagar</div>
        <div className="font-display text-5xl text-primary mt-1">R${total.toFixed(2)}</div>
        <div className="text-xs text-muted-foreground mt-2">Pague em dinheiro ao motoboy na entrega</div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest text-muted-foreground">Troco para quanto? (opcional)</label>
        <input
          value={changeFor}
          onChange={(e) => setChangeFor(e.target.value.replace(/\D/g, ""))}
          placeholder="Ex: 100"
          inputMode="numeric"
          className="mt-1 w-full h-12 rounded-xl bg-background border border-border px-4 text-base"
        />
        {changeFor && +changeFor > total && (
          <p className="text-xs text-primary mt-2">Troco: <strong>R${(+changeFor - total).toFixed(2)}</strong></p>
        )}
      </div>

      <button
        onClick={() => onConfirmed(changeFor ? +changeFor : undefined)}
        className="w-full rounded-full bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow"
      >
        Confirmar pedido
      </button>
    </div>
  );
}

/* helpers ─────────────────── */
function formatCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})/g, "$1 ").trim();
}
function formatExp(v: string) {
  const c = v.replace(/\D/g, "").slice(0, 4);
  return c.length > 2 ? `${c.slice(0, 2)}/${c.slice(2)}` : c;
}
function detectBrand(v: string) {
  const n = v.replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "Master";
  if (/^3[47]/.test(n)) return "Amex";
  if (/^(606282|3841)/.test(n)) return "Elo";
  return "Cartão";
}
function luhn(s: string) {
  if (s.length < 13) return false;
  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    let d = +s[s.length - 1 - i];
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return sum % 10 === 0;
}

function CardPreview({ number, name, exp, brand }: { number: string; name: string; exp: string; brand: string }) {
  return (
    <div className="rounded-2xl p-5 bg-gradient-to-br from-charcoal via-secondary to-charcoal text-cream font-mono text-sm relative overflow-hidden border border-border">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-ember opacity-30 blur-2xl" />
      <div className="flex justify-between items-start">
        <div className="h-7 w-10 rounded-md bg-gradient-to-br from-cheese to-accent/70" />
        <div className="font-display text-base tracking-wide">{brand}</div>
      </div>
      <div className="mt-6 text-lg tracking-[0.18em]">{number || "•••• •••• •••• ••••"}</div>
      <div className="mt-4 flex justify-between text-[10px] uppercase tracking-widest text-cream/70">
        <div>{name || "Nome do titular"}</div>
        <div>{exp || "MM/AA"}</div>
      </div>
    </div>
  );
}

function FakeQR() {
  // Padrão visual simulando QR — em produção use uma lib (qrcode)
  return (
    <div className="grid grid-cols-21 gap-px w-full h-full" style={{ gridTemplateColumns: "repeat(21, 1fr)" }}>
      {Array.from({ length: 441 }).map((_, i) => {
        const r = Math.floor(i / 21), c = i % 21;
        const corner = (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
        const cornerInner = (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= 16 && c <= 18) || (r >= 16 && r <= 18 && c >= 2 && c <= 4);
        const cornerBorder = corner && (r === 0 || r === 6 || c === 0 || c === 6 || (r > 13 && (r === 14 || r === 20 || c === 0 || c === 6)));
        const isOn = cornerInner || cornerBorder || (!corner && (i * 17 + r * 3 + c * 5) % 4 === 0);
        return <div key={i} className={isOn ? "bg-charcoal" : "bg-cream"} />;
      })}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, inputMode, autoCapitalize }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
  inputMode?: "numeric" | "text"; autoCapitalize?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        autoCapitalize={autoCapitalize}
        className="mt-1 w-full h-12 rounded-xl bg-background border border-border px-4 text-base outline-none focus:border-primary"
      />
    </div>
  );
}
