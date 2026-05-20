import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CreditCard, Wallet, QrCode, MapPin, User, Lock, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { ShippingCalculator } from "@/components/ShippingCalculator";
import { PaymentModal } from "@/components/PaymentModal";
import { useStore, cartSelectors } from "@/lib/store";
import { authService } from "@/services/auth.service";
import type { PaymentMethod } from "@/data/types";
import type { ShippingQuote } from "@/services/shipping.service";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — MHouse Burguer" }] }),
  component: Checkout,
});

function Checkout() {
  const cart = useStore((s) => s.cart);
  const subtotal = useStore(cartSelectors.subtotal);
  const currentUser = useStore((s) => s.currentUser);
  const placeOrder = useStore((s) => s.placeOrder);
  const settings = useStore((s) => s.settings);
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(currentUser ? 2 : 1);
  const [authMode, setAuthMode] = useState<"new" | "existing">("new");
  const [form, setForm] = useState({
    name: currentUser?.name ?? "",
    phone: currentUser?.phone ?? "",
    email: currentUser?.email ?? "",
    address: currentUser?.address ?? "",
  });
  const [payment, setPayment] = useState<PaymentMethod>("Pix");
  const [quote, setQuote] = useState<ShippingQuote | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const shipping = quote?.ok ? quote.price : settings.shipping.baseFee;
  const total = subtotal + shipping;

  const availablePayments = useMemo(() => settings.payments, [settings.payments]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-md mx-auto text-center py-24 px-4">
          <h1 className="font-display text-4xl">Carrinho vazio</h1>
          <p className="text-muted-foreground mt-2">Adicione alguns lanches para finalizar.</p>
          <Link to="/" className="inline-block mt-6 rounded-full bg-primary text-primary-foreground px-6 h-11 leading-[2.75rem] font-semibold">
            Ver cardápio
          </Link>
        </div>
      </div>
    );
  }

  const handleAuth = async () => {
    if (authMode === "existing") {
      const u = await authService.signIn(form.phone);
      if (!u) { alert("Cliente não encontrado. Cadastre-se."); return; }
    } else {
      if (!form.name || !form.phone || !form.address) { alert("Preencha todos os campos"); return; }
      await authService.signUp({ name: form.name, phone: form.phone, email: form.email, address: form.address });
    }
    setStep(2);
  };

  const handleConfirmed = (extra?: { changeFor?: number }) => {
    const user = useStore.getState().currentUser!;
    const order = placeOrder({
      customer: user,
      shipping,
      payment,
      destination: quote?.destination,
      changeFor: extra?.changeFor,
    });
    setPaymentOpen(false);
    navigate({ to: "/pedido/$id", params: { id: order.id } });
  };

  return (
    <div className="min-h-screen bg-background pb-[env(safe-area-inset-bottom)]">
      <Header />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Continuar comprando
        </Link>

        <div className="flex items-center gap-3 mb-8">
          {[{ n: 1, l: "Conta" }, { n: 2, l: "Entrega" }, { n: 3, l: "Pagamento" }].map((s, i, arr) => (
            <div key={s.n} className="flex items-center gap-3 flex-1">
              <div className={`h-9 w-9 grid place-items-center rounded-full font-display text-sm ${step >= s.n ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                {step > s.n ? <CheckCircle2 className="h-4 w-4" /> : s.n}
              </div>
              <span className={`text-sm ${step >= s.n ? "" : "text-muted-foreground"}`}>{s.l}</span>
              {i < arr.length - 1 && <div className={`flex-1 h-px ${step > s.n ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-6">
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <h2 className="font-display text-2xl flex items-center gap-2"><User className="h-5 w-5 text-primary" />Identifique-se</h2>
                  <div className="flex gap-1 text-xs">
                    <button onClick={() => setAuthMode("new")} className={`px-3 h-8 rounded-full ${authMode === "new" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>Sou novo</button>
                    <button onClick={() => setAuthMode("existing")} className={`px-3 h-8 rounded-full ${authMode === "existing" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>Já tenho conta</button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-5">
                  {authMode === "new"
                    ? "Crie sua conta para acompanhar pedidos, acumular cashback e refazer pedidos em 1 clique."
                    : "Entre com seu telefone cadastrado."}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {authMode === "new" && <Field label="Nome completo" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="João Silva" />}
                  <Field label="Telefone (WhatsApp)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="(11) 99999-0000" />
                  {authMode === "new" && (
                    <>
                      <Field label="E-mail (opcional)" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="voce@email.com" />
                      <Field label="Endereço completo" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="Rua, número, bairro" full />
                    </>
                  )}
                </div>

                <button onClick={handleAuth} className="mt-6 w-full sm:w-auto rounded-full bg-primary text-primary-foreground px-8 min-h-12 font-semibold shadow-glow">
                  {authMode === "new" ? "Criar conta e continuar" : "Entrar e continuar"}
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6 space-y-5">
                <h2 className="font-display text-2xl flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" />Endereço de entrega</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Endereço completo" value={form.address} onChange={(v) => setForm({ ...form, address: v })} full />
                  <Field label="Telefone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                  <Field label="Nome" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                </div>
                <ShippingCalculator subtotal={subtotal} onQuote={setQuote} />
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="rounded-full border border-border px-5 min-h-12 text-sm font-semibold">Voltar</button>
                  <button onClick={() => setStep(3)} disabled={!quote?.ok} className="flex-1 rounded-full bg-primary text-primary-foreground min-h-12 font-semibold shadow-glow disabled:opacity-50">
                    Ir para pagamento
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-display text-2xl flex items-center gap-2 mb-4"><Lock className="h-5 w-5 text-primary" />Pagamento</h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  {([
                    { id: "Pix" as const, icon: QrCode, sub: "Aprovação instantânea" },
                    { id: "Cartão" as const, icon: CreditCard, sub: "Crédito ou débito" },
                    { id: "Dinheiro" as const, icon: Wallet, sub: "Pague na entrega" },
                  ] as const).filter((p) => availablePayments.includes(p.id)).map((p) => (
                    <button key={p.id} onClick={() => setPayment(p.id)}
                      className={`p-4 rounded-xl border text-left transition ${payment === p.id ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/40"}`}>
                      <p.icon className={`h-5 w-5 mb-2 ${payment === p.id ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="font-semibold">{p.id}</div>
                      <div className="text-[11px] text-muted-foreground">{p.sub}</div>
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(2)} className="rounded-full border border-border px-5 min-h-12 text-sm font-semibold">Voltar</button>
                  <button onClick={() => setPaymentOpen(true)} className="flex-1 rounded-full bg-gradient-ember text-primary-foreground min-h-12 font-semibold shadow-glow">
                    Pagar R${total.toFixed(2)}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          <aside className="rounded-2xl border border-border bg-card p-6 h-fit lg:sticky lg:top-24">
            <h3 className="font-display text-xl mb-4">Resumo</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cart.map((i) => (
                <div key={i.id} className="flex gap-3 items-center">
                  <div className="h-12 w-12 rounded-lg grid place-items-center shrink-0" style={{ background: `radial-gradient(circle, ${i.burger.accent}40, transparent)` }}>
                    <img src={i.burger.image} alt="" className="h-11 w-11 object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{i.qty}× {i.burger.name}</div>
                    <div className="text-xs text-muted-foreground">R${i.burger.price.toFixed(2)}</div>
                  </div>
                  <div className="font-semibold text-sm">R${(i.qty * i.burger.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-4 pt-4 space-y-2 text-sm">
              <Row label="Subtotal" value={`R$${subtotal.toFixed(2)}`} />
              <Row label="Entrega" value={shipping === 0 ? "Grátis" : `R$${shipping.toFixed(2)}`} />
              <Row label={`Cashback (${settings.cashbackPercent}%)`} value={`+R$${(subtotal * settings.cashbackPercent / 100).toFixed(2)}`} accent />
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="font-semibold">Total</span>
                <span className="font-display text-3xl text-primary">R${total.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <PaymentModal open={paymentOpen} method={payment} total={total} onClose={() => setPaymentOpen(false)} onConfirmed={handleConfirmed} />
    </div>
  );
}

function Field({ label, value, onChange, placeholder, full }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="mt-1 w-full h-12 rounded-xl bg-background border border-border px-4 text-base outline-none focus:border-primary" />
    </div>
  );
}
function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "text-accent font-semibold" : ""}>{value}</span>
    </div>
  );
}
