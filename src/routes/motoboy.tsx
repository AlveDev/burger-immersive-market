import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Bike, MapPin, Phone, Navigation, CheckCircle2, Power, DollarSign, Star, Clock, LogOut, Flame, Package, History } from "lucide-react";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/motoboy")({
  head: () => ({ meta: [{ title: "Painel Motoboy — MHouse" }] }),
  component: MotoboyPanel,
});

function MotoboyPanel() {
  const driver = useStore((s) => s.currentDriver);
  const signIn = useStore((s) => s.signInDriver);
  const signOut = useStore((s) => s.signOutDriver);
  const [phone, setPhone] = useState("");

  if (!driver) {
    return (
      <div className="min-h-screen bg-background grid place-items-center p-4">
        <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-full bg-gradient-ember grid place-items-center shadow-glow">
              <Bike className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display text-2xl">Motoboy MHouse</div>
              <div className="text-xs text-muted-foreground">Entre com seu telefone</div>
            </div>
          </div>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefone cadastrado"
            className="w-full h-12 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary"
          />
          <button onClick={() => { const d = signIn(phone); if (!d) alert("Não encontrado. Tente: (11) 98711-2200"); }}
            className="mt-3 w-full rounded-full bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow">
            Entrar
          </button>
          <div className="mt-6 p-3 rounded-xl bg-secondary text-xs text-muted-foreground">
            <strong className="text-foreground">Demo:</strong> use <span className="text-primary">(11) 98711-2200</span> (Bruno) ou <span className="text-primary">(11) 97712-9090</span> (Marcos)
          </div>
          <Link to="/" className="block text-center mt-4 text-xs text-muted-foreground hover:text-foreground">← Voltar ao site</Link>
        </div>
      </div>
    );
  }

  return <DriverDashboard />;
}

function DriverDashboard() {
  const driver = useStore((s) => s.currentDriver)!;
  const orders = useStore((s) => s.orders);
  const setStatus = useStore((s) => s.setOrderStatus);
  const toggle = useStore((s) => s.toggleDriverOnline);
  const signOut = useStore((s) => s.signOutDriver);
  const [tab, setTab] = useState<"disponiveis" | "ativo" | "historico">("disponiveis");

  const available = orders.filter((o) => o.status === "Pronto" && !o.driverId);
  const active = orders.find((o) => o.driverId === driver.id && o.status === "Em rota");
  const history = orders.filter((o) => o.driverId === driver.id && o.status === "Entregue");
  const earnings = history.length * 8 + (active ? 8 : 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-ember text-primary-foreground">
        <div className="mx-auto max-w-2xl px-4 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-charcoal/30 grid place-items-center backdrop-blur"><Flame className="h-4 w-4" /></div>
            <span className="font-display text-xl">MHOUSE · Motoboy</span>
          </Link>
          <button onClick={signOut} className="h-9 w-9 grid place-items-center rounded-full bg-charcoal/30 backdrop-blur"><LogOut className="h-4 w-4" /></button>
        </div>

        <div className="mx-auto max-w-2xl px-4 pb-6 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-charcoal/30 grid place-items-center font-display text-2xl backdrop-blur">{driver.name[0]}</div>
          <div className="flex-1">
            <div className="font-display text-xl">Olá, {driver.name.split(" ")[0]}</div>
            <div className="text-xs opacity-80 flex items-center gap-3">
              <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {driver.rating}</span>
              <span>{driver.deliveries} entregas</span>
            </div>
          </div>
          <button onClick={() => toggle(driver.id)} className={`px-3 h-10 rounded-full text-xs font-bold flex items-center gap-2 ${driver.online ? "bg-charcoal text-foreground" : "bg-card text-muted-foreground"}`}>
            <Power className="h-3.5 w-3.5" /> {driver.online ? "ONLINE" : "OFFLINE"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 -mt-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { i: DollarSign, l: "Hoje", v: `R$${earnings}` },
            { i: Package, l: "Entregas", v: history.length.toString() },
            { i: Clock, l: "Online", v: "3h 12m" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-border bg-card p-3 text-center">
              <s.i className="h-4 w-4 text-primary mx-auto" />
              <div className="font-display text-xl mt-1">{s.v}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-full bg-card border border-border mb-4">
          {[
            { k: "disponiveis", l: `Disponíveis (${available.length})` },
            { k: "ativo", l: `Em rota ${active ? "•" : ""}` },
            { k: "historico", l: "Histórico" },
          ].map((t) => (
            <button key={t.k} onClick={() => setTab(t.k as typeof tab)} className={`flex-1 h-10 rounded-full text-xs font-semibold ${tab === t.k ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
              {t.l}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === "disponiveis" && (
          <div className="space-y-3">
            {!driver.online && (
              <div className="rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm p-4 text-center">
                Você está offline. Ative para receber pedidos.
              </div>
            )}
            {driver.online && available.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Bike className="h-10 w-10 mx-auto opacity-40 mb-3" />
                Nenhum pedido disponível agora. Aguardando...
              </div>
            )}
            {driver.online && available.map((o) => (
              <motion.div key={o.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="p-4 border-b border-border bg-secondary/30 flex items-center justify-between">
                  <div>
                    <div className="font-display text-xl text-primary">{o.code}</div>
                    <div className="text-xs text-muted-foreground">há {Math.floor((Date.now() - o.createdAt) / 60000)}min</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Ganho</div>
                    <div className="font-display text-2xl text-accent">R$ 8</div>
                  </div>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-xs text-muted-foreground">Entregar para {o.customer.name}</div>
                      <div className="font-semibold">{o.customer.address}</div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">{o.items.length} itens · ~2.4km · R${o.total.toFixed(2)} ({o.payment})</div>
                </div>
                <button onClick={() => setStatus(o.id, "Em rota", driver.id)} className="w-full bg-gradient-ember text-primary-foreground h-12 font-semibold flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Aceitar entrega
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "ativo" && (
          active ? (
            <div className="rounded-2xl border border-primary/40 bg-card overflow-hidden shadow-glow">
              <div className="p-5 bg-gradient-ember text-primary-foreground">
                <div className="text-xs uppercase tracking-widest opacity-80">Em rota agora</div>
                <div className="font-display text-3xl mt-1">{active.code}</div>
                <div className="text-sm mt-1 opacity-90">{active.customer.name} · R${active.total.toFixed(2)}</div>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Endereço</div>
                  <div className="font-semibold">{active.customer.address}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Itens</div>
                  {active.items.map((i) => (
                    <div key={i.id} className="text-sm flex justify-between">
                      <span>{i.qty}× {i.burger.name}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs p-3 rounded-lg bg-secondary">
                  <span className="text-muted-foreground">Pagamento:</span> <span className="font-semibold">{active.payment}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a href={`tel:${active.customer.phone.replace(/\D/g, "")}`} className="rounded-xl bg-secondary h-11 grid place-items-center font-semibold text-sm">
                    <Phone className="h-4 w-4 inline mr-1.5" /> Ligar
                  </a>
                  <a href={`https://maps.google.com/?q=${encodeURIComponent(active.customer.address)}`} target="_blank" className="rounded-xl bg-secondary h-11 grid place-items-center font-semibold text-sm">
                    <Navigation className="h-4 w-4 inline mr-1.5" /> Navegar
                  </a>
                </div>
                <button onClick={() => setStatus(active.id, "Entregue")} className="w-full rounded-xl bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow">
                  Confirmar entrega
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <History className="h-10 w-10 mx-auto opacity-40 mb-3" />
              Nenhuma entrega em rota.
            </div>
          )
        )}

        {tab === "historico" && (
          <div className="space-y-2">
            {history.length === 0 && <p className="text-center text-muted-foreground py-12">Sem entregas finalizadas ainda.</p>}
            {history.map((o) => (
              <div key={o.id} className="rounded-xl border border-border bg-card p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent/20 text-accent grid place-items-center"><CheckCircle2 className="h-5 w-5" /></div>
                <div className="flex-1">
                  <div className="font-semibold text-sm">{o.code} · {o.customer.name}</div>
                  <div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString("pt-BR")}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg text-accent">+R$8</div>
                  {o.rating && <div className="text-[10px] flex items-center gap-0.5 justify-end"><Star className="h-3 w-3 fill-accent text-accent" />{o.rating}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
