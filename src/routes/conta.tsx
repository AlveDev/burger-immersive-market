import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { User, LogOut, ShoppingBag, Star, Gift, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/conta")({
  head: () => ({ meta: [{ title: "Minha conta — MHouse" }] }),
  component: Account,
});

function Account() {
  const user = useStore((s) => s.currentUser);
  const allOrders = useStore((s) => s.orders);
  const orders = allOrders.filter((o) => user && o.customer.id === user.id);
  const signIn = useStore((s) => s.signIn);
  const signOut = useStore((s) => s.signOut);
  const signUp = useStore((s) => s.signUp);
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="mx-auto max-w-md px-4 py-16">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h1 className="font-display text-3xl">{mode === "in" ? "Entrar" : "Criar conta"}</h1>
            <p className="text-sm text-muted-foreground mt-1">Acompanhe seus pedidos e ganhe cashback.</p>

            {mode === "in" ? (
              <div className="mt-6 space-y-3">
                <input className="w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary"
                  placeholder="Telefone cadastrado" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <button onClick={() => { const u = signIn(phone); if (!u) alert("Não encontrado"); }}
                  className="w-full rounded-full bg-primary text-primary-foreground h-11 font-semibold shadow-glow">
                  Entrar
                </button>
                <button onClick={() => setMode("up")} className="w-full text-sm text-muted-foreground hover:text-foreground">
                  Não tem conta? <span className="text-primary">Cadastrar</span>
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <input className="w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary" placeholder="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input className="w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary" placeholder="Telefone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input className="w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary" placeholder="E-mail (opcional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input className="w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary" placeholder="Endereço" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                <button onClick={() => { if (!form.name || !form.phone) return alert("Nome e telefone obrigatórios"); signUp(form); }}
                  className="w-full rounded-full bg-primary text-primary-foreground h-11 font-semibold shadow-glow">
                  Criar conta
                </button>
                <button onClick={() => setMode("in")} className="w-full text-sm text-muted-foreground hover:text-foreground">
                  Já tem conta? <span className="text-primary">Entrar</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const cashback = orders.reduce((a, o) => a + o.total * 0.02, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-gradient-ember grid place-items-center font-display text-2xl text-primary-foreground shadow-glow">
              {user.name[0]}
            </div>
            <div>
              <h1 className="font-display text-3xl">Olá, {user.name.split(" ")[0]}</h1>
              <p className="text-sm text-muted-foreground">{user.phone}</p>
            </div>
          </div>
          <button onClick={signOut} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive">
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <Card icon={ShoppingBag} label="Pedidos" value={orders.length.toString()} />
          <Card icon={Gift} label="Cashback acumulado" value={`R$${cashback.toFixed(2)}`} />
          <Card icon={Star} label="Cliente desde" value={new Date(user.createdAt).toLocaleDateString("pt-BR")} />
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 mb-6">
          <h2 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />Endereço principal</h2>
          <p className="text-sm text-muted-foreground mt-1">{user.address}</p>
        </div>

        <h2 className="font-display text-2xl mb-4">Histórico de pedidos</h2>
        {orders.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            Nenhum pedido ainda. <Link to="/" className="text-primary">Fazer o primeiro!</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <Link key={o.id} to="/pedido/$id" params={{ id: o.id }} className="block rounded-2xl border border-border bg-card p-5 hover:border-primary/60 transition">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString("pt-BR")}</div>
                    <div className="font-semibold mt-1">{o.code} · {o.items.length} {o.items.length === 1 ? "item" : "itens"}</div>
                    <div className="text-xs text-muted-foreground">{o.items.map((i) => `${i.qty}× ${i.burger.name}`).join(", ")}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl text-primary">R${o.total.toFixed(2)}</div>
                    <span className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border border-border bg-secondary">
                      {o.status}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <Icon className="h-5 w-5 text-primary" />
      <div className="mt-3 font-display text-3xl">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
