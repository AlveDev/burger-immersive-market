import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  TrendingUp, DollarSign, ShoppingBag, Users, Flame, Clock,
  ArrowUpRight, Package, ChefHat, Settings, BarChart3, Eye, EyeOff,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";
import { burgers } from "@/lib/burgers";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — MHouse Burguer" },
      { name: "description", content: "Painel administrativo MHouse." },
    ],
  }),
  component: Admin,
});

const sales = [
  { d: "Seg", v: 1240 }, { d: "Ter", v: 1580 }, { d: "Qua", v: 1320 },
  { d: "Qui", v: 1890 }, { d: "Sex", v: 2840 }, { d: "Sáb", v: 3420 },
  { d: "Dom", v: 2980 },
];
const topSelling = burgers.map((b, i) => ({
  name: b.name.split(" ")[0],
  pedidos: 240 - i * 38,
}));

const recentOrders = [
  { id: "#3421", cliente: "Lucas M.", itens: 2, total: 48, status: "Preparando", time: "2 min" },
  { id: "#3420", cliente: "Ana B.", itens: 3, total: 72, status: "Saiu p/ entrega", time: "8 min" },
  { id: "#3419", cliente: "Pedro S.", itens: 1, total: 24, status: "Entregue", time: "15 min" },
  { id: "#3418", cliente: "Maria L.", itens: 4, total: 96, status: "Entregue", time: "28 min" },
  { id: "#3417", cliente: "João R.", itens: 2, total: 54, status: "Entregue", time: "42 min" },
];

const statusColor = {
  "Preparando": "bg-accent/20 text-accent border-accent/40",
  "Saiu p/ entrega": "bg-primary/20 text-primary border-primary/40",
  "Entregue": "bg-secondary text-muted-foreground border-border",
} as const;

function Admin() {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar p-4">
        <Link to="/" className="flex items-center gap-2.5 mb-8 px-2">
          <div className="h-9 w-9 rounded-full bg-gradient-ember grid place-items-center">
            <Flame className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-none">
            <div className="font-display text-lg">MHOUSE</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Admin</div>
          </div>
        </Link>

        <nav className="space-y-1 text-sm">
          {[
            { i: BarChart3, l: "Dashboard", active: true },
            { i: ShoppingBag, l: "Pedidos" },
            { i: Package, l: "Cardápio" },
            { i: ChefHat, l: "Cozinha" },
            { i: Users, l: "Clientes" },
            { i: Settings, l: "Configurações" },
          ].map((it) => (
            <button
              key={it.l}
              className={`w-full flex items-center gap-3 px-3 h-10 rounded-lg transition ${
                it.active
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <it.i className="h-4 w-4" />
              {it.l}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-xl bg-gradient-ember p-4 text-primary-foreground">
          <div className="font-display text-lg leading-tight">Loja aberta</div>
          <div className="text-xs opacity-80 mt-1">Encerra em 4h 12min</div>
          <button className="mt-3 w-full rounded-md bg-charcoal/30 hover:bg-charcoal/50 text-xs font-semibold h-8 backdrop-blur">
            Pausar pedidos
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="h-16 border-b border-border flex items-center justify-between px-6">
          <div>
            <h1 className="font-display text-2xl">Olá, Mateus 👋</h1>
            <p className="text-xs text-muted-foreground">Resumo de hoje · sexta-feira</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-9 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:border-primary/60">
              <Eye className="h-4 w-4" /> Ver storefront
            </button>
            <div className="h-9 w-9 rounded-full bg-gradient-ember grid place-items-center font-bold text-primary-foreground">M</div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { i: DollarSign, l: "Faturamento hoje", v: "R$ 2.840", d: "+18% vs ontem", up: true },
              { i: ShoppingBag, l: "Pedidos", v: "47", d: "+12 vs ontem", up: true },
              { i: Clock, l: "Tempo médio", v: "28min", d: "-3min vs ontem", up: true },
              { i: TrendingUp, l: "Ticket médio", v: "R$ 60,42", d: "+R$ 4 vs ontem", up: true },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center">
                    <s.i className="h-4 w-4" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </div>
                <div className="mt-4 font-display text-3xl">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                <div className="text-[11px] mt-2 text-accent">{s.d}</div>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Vendas na semana</h3>
                  <p className="text-xs text-muted-foreground">Receita por dia (R$)</p>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl text-primary">R$ 15.270</div>
                  <div className="text-[11px] text-accent">+24% vs semana anterior</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={sales}>
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 50)" vertical={false} />
                  <XAxis dataKey="d" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.21 0.025 50)",
                      border: "1px solid oklch(0.3 0.03 50)",
                      borderRadius: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="v" stroke="oklch(0.68 0.21 38)" strokeWidth={2} fill="url(#g)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold">Mais vendidos</h3>
              <p className="text-xs text-muted-foreground mb-4">Últimos 7 dias</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={topSelling} layout="vertical" margin={{ left: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} width={60} />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.21 0.025 50)",
                      border: "1px solid oklch(0.3 0.03 50)",
                      borderRadius: 12,
                    }}
                  />
                  <Bar dataKey="pedidos" fill="oklch(0.82 0.18 88)" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders + Menu management */}
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-2xl border border-border bg-card overflow-hidden">
              <div className="p-5 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Pedidos em andamento</h3>
                  <p className="text-xs text-muted-foreground">Atualizado em tempo real</p>
                </div>
                <button className="text-xs text-primary hover:underline">Ver todos</button>
              </div>
              <div className="divide-y divide-border">
                {recentOrders.map((o) => (
                  <div key={o.id} className="p-4 flex items-center gap-4 hover:bg-secondary/40 transition">
                    <div className="font-mono text-xs text-muted-foreground w-14">{o.id}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm">{o.cliente}</div>
                      <div className="text-xs text-muted-foreground">{o.itens} itens · há {o.time}</div>
                    </div>
                    <div className="font-display text-lg text-primary w-20 text-right">R${o.total}</div>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${statusColor[o.status as keyof typeof statusColor]}`}>
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Cardápio</h3>
                  <p className="text-xs text-muted-foreground">{burgers.length} itens ativos</p>
                </div>
                <button className="text-xs rounded-full bg-primary text-primary-foreground px-3 h-7 font-semibold">+ Novo</button>
              </div>
              <div className="space-y-2">
                {burgers.map((b) => (
                  <div key={b.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/60">
                    <div
                      className="h-10 w-10 rounded-lg shrink-0 grid place-items-center"
                      style={{ background: `radial-gradient(circle, ${b.accent}40, transparent)` }}
                    >
                      <img src={b.image} alt="" className="h-9 w-9 object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{b.name}</div>
                      <div className="text-[11px] text-muted-foreground">R${b.price} · {b.calories}kcal</div>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground">
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
