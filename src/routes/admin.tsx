import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  TrendingUp, DollarSign, ShoppingBag, Users, Flame, Clock,
  ArrowUpRight, Package, ChefHat, Settings, BarChart3, Eye, Bike,
  Search, Filter, Plus, Edit, Trash2, MoreVertical, MapPin, Phone,
  Bell, Truck, Pause, Play, Star, Lock,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";
import { burgers as seedBurgers, type Burger } from "@/lib/burgers";
import { useStore, type OrderStatus } from "@/lib/store";
import { useCan } from "@/components/Can";
import { ROLE_LABELS, hasPermission } from "@/lib/permissions";
import { ConfigTab } from "@/components/admin/ConfigTab";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import { CustomerProfileDrawer } from "@/components/admin/CustomerProfileDrawer";
import { FunnelWidget } from "@/components/admin/FunnelWidget";
import { auditService } from "@/services/audit.service";
import type { Permission, Customer } from "@/data/types";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — MHouse Burguer" }] }),
  validateSearch: (s: Record<string, unknown>) => ({ tab: (s.tab as string | undefined) }),
  component: Admin,
});

type Tab = "dashboard" | "pedidos" | "cardapio" | "cozinha" | "clientes" | "motoboys" | "configuracoes";

const sales = [
  { d: "Seg", v: 1240 }, { d: "Ter", v: 1580 }, { d: "Qua", v: 1320 },
  { d: "Qui", v: 1890 }, { d: "Sex", v: 2840 }, { d: "Sáb", v: 3420 }, { d: "Dom", v: 2980 },
];
const hourly = Array.from({ length: 8 }, (_, i) => ({ h: `${18 + i}h`, p: Math.round(8 + Math.random() * 22) }));
const channelData = [
  { name: "App", value: 62, color: "oklch(0.68 0.21 38)" },
  { name: "WhatsApp", value: 24, color: "oklch(0.82 0.18 88)" },
  { name: "Salão", value: 14, color: "oklch(0.55 0.18 25)" },
];

const statusColor: Record<OrderStatus, string> = {
  "Recebido": "bg-secondary text-foreground border-border",
  "Preparando": "bg-accent/20 text-accent border-accent/40",
  "Pronto": "bg-cheese/20 text-cheese border-cheese/40",
  "Em rota": "bg-primary/20 text-primary border-primary/40",
  "Entregue": "bg-secondary text-muted-foreground border-border",
  "Cancelado": "bg-destructive/20 text-destructive border-destructive/40",
};

const TAB_PERM: Record<Tab, Permission> = {
  dashboard: "dashboard.view",
  pedidos: "orders.view",
  cardapio: "menu.view",
  cozinha: "kitchen.view",
  clientes: "customers.view",
  motoboys: "drivers.view",
  configuracoes: "settings.view",
};

function Admin() {
  const currentAdmin = useStore((s) => s.currentAdmin);
  const role = currentAdmin?.role;
  const search = Route.useSearch();
  // Pick first allowed tab (honor ?tab= when permitted)
  const allowedOrder = ["dashboard", "pedidos", "cardapio", "cozinha", "clientes", "motoboys", "configuracoes"] as Tab[];
  const requested = search.tab as Tab | undefined;
  const initialTab = (requested && allowedOrder.includes(requested) && hasPermission(role, TAB_PERM[requested]))
    ? requested
    : (allowedOrder.find((t) => hasPermission(role, TAB_PERM[t])) ?? "configuracoes");
  const [tab, setTab] = useState<Tab>(initialTab);
  const storeOpen = useStore((s) => s.storeOpen);
  const toggleStore = useStore((s) => s.toggleStoreOpen);

  const tabs: { i: typeof BarChart3; l: string; k: Tab; perm: Permission }[] = [
    { i: BarChart3, l: "Dashboard", k: "dashboard", perm: "dashboard.view" },
    { i: ShoppingBag, l: "Pedidos", k: "pedidos", perm: "orders.view" },
    { i: Package, l: "Cardápio", k: "cardapio", perm: "menu.view" },
    { i: ChefHat, l: "Cozinha", k: "cozinha", perm: "kitchen.view" },
    { i: Users, l: "Clientes", k: "clientes", perm: "customers.view" },
    { i: Bike, l: "Motoboys", k: "motoboys", perm: "drivers.view" },
    { i: Settings, l: "Configurações", k: "configuracoes", perm: "settings.view" },
  ];

  const visibleTabs = tabs.filter((t) => hasPermission(role, t.perm));

  return (
    <div className="min-h-screen flex bg-background">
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
          {visibleTabs.map((it) => (
            <button key={it.k} onClick={() => setTab(it.k)}
              className={`w-full flex items-center gap-3 px-3 h-10 rounded-lg transition ${
                tab === it.k ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}>
              <it.i className="h-4 w-4" />
              {it.l}
            </button>
          ))}
        </nav>

        {currentAdmin && (
          <div className="mt-4 rounded-xl bg-secondary p-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-gradient-ember grid place-items-center text-[10px] font-bold text-primary-foreground">{currentAdmin.name[0]}</div>
              <div className="min-w-0">
                <div className="font-semibold truncate">{currentAdmin.name.split(" ")[0]}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{ROLE_LABELS[currentAdmin.role]}</div>
              </div>
            </div>
          </div>
        )}

        <div className={`mt-3 rounded-xl p-4 ${storeOpen ? "bg-gradient-ember text-primary-foreground" : "bg-secondary"}`}>
          <div className="font-display text-lg leading-tight">{storeOpen ? "Loja aberta" : "Loja fechada"}</div>
          <div className="text-xs opacity-80 mt-1">{storeOpen ? "Recebendo pedidos" : "Abrir manualmente"}</div>
          <button onClick={() => { toggleStore(); auditService.log({ actor: currentAdmin?.name ?? "Admin", action: storeOpen ? "Fechou a loja" : "Abriu a loja" }); }} className="mt-3 w-full rounded-md bg-charcoal/30 hover:bg-charcoal/50 text-xs font-semibold h-8 backdrop-blur flex items-center justify-center gap-1.5">
            {storeOpen ? <><Pause className="h-3 w-3" /> Pausar</> : <><Play className="h-3 w-3" /> Abrir</>}
          </button>
        </div>
      </aside>

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-card border-t border-border flex overflow-x-auto pb-[env(safe-area-inset-bottom)]">
        {visibleTabs.map((it) => (
          <button key={it.k} onClick={() => setTab(it.k)} className={`flex-1 min-w-[56px] h-14 grid place-items-center ${tab === it.k ? "text-primary" : "text-muted-foreground"}`}>
            <it.i className="h-5 w-5" />
          </button>
        ))}
      </div>

      <main className="flex-1 min-w-0 pb-20 lg:pb-0">
        <header className="h-16 border-b border-border flex items-center justify-between px-4 sm:px-6 sticky top-0 bg-background/80 backdrop-blur z-30">
          <div>
            <h1 className="font-display text-xl sm:text-2xl">{tabTitle(tab, currentAdmin?.name)}</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">{tabSubtitle(tab)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="Notificações" className="relative h-9 w-9 grid place-items-center rounded-lg border border-border hover:border-primary/60">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
            </button>
            <Link to="/" className="h-9 px-3 rounded-lg border border-border text-sm flex items-center gap-2 hover:border-primary/60">
              <Eye className="h-4 w-4" /> <span className="hidden sm:inline">Storefront</span>
            </Link>
            <div className="h-9 w-9 rounded-full bg-gradient-ember grid place-items-center font-bold text-primary-foreground text-xs">{currentAdmin?.name[0] ?? "M"}</div>
          </div>
        </header>

        <div className="p-4 sm:p-6">
          <PermissionGate tab={tab}>
            {tab === "dashboard" && <DashboardTab />}
            {tab === "pedidos" && <PedidosTab />}
            {tab === "cardapio" && <CardapioTab />}
            {tab === "cozinha" && <CozinhaTab />}
            {tab === "clientes" && <ClientesTab />}
            {tab === "motoboys" && <MotoboysTab />}
            {tab === "configuracoes" && <ConfigTab />}
          </PermissionGate>
        </div>
      </main>
    </div>
  );
}

function PermissionGate({ tab, children }: { tab: Tab; children: React.ReactNode }) {
  const allowed = useCan(TAB_PERM[tab]);
  if (!allowed) {
    return (
      <div className="text-center py-20">
        <Lock className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
        <h2 className="font-display text-2xl">Acesso restrito</h2>
        <p className="text-sm text-muted-foreground mt-1">Você não tem permissão para esta seção. Troque de usuário em Configurações → Permissões.</p>
      </div>
    );
  }
  return <>{children}</>;
}

function tabTitle(t: Tab, name?: string) {
  return {
    dashboard: `Olá, ${name?.split(" ")[0] ?? "Admin"} 👋`,
    pedidos: "Pedidos", cardapio: "Cardápio",
    cozinha: "Cozinha — KDS", clientes: "Clientes", motoboys: "Motoboys",
    configuracoes: "Configurações",
  }[t];
}
function tabSubtitle(t: Tab) {
  return {
    dashboard: "Resumo de hoje", pedidos: "Gerencie todos os pedidos",
    cardapio: "Adicione e edite produtos", cozinha: "Atualize o status em tempo real",
    clientes: "Sua base e seus melhores", motoboys: "Equipe de entrega",
    configuracoes: "Loja, frete, RBAC e auditoria",
  }[t];
}

/* ───────── DASHBOARD ───────── */
function DashboardTab() {
  const orders = useStore((s) => s.orders);
  const totalToday = orders.filter((o) => Date.now() - o.createdAt < 86400000).reduce((a, o) => a + o.total, 0);
  const ordersToday = orders.filter((o) => Date.now() - o.createdAt < 86400000).length;
  const top = seedBurgers.slice(0, 6).map((b: Burger, i: number) => ({ name: b.name.split(" ")[0], pedidos: 240 - i * 38 }));

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { i: DollarSign, l: "Faturamento hoje", v: `R$ ${totalToday.toFixed(0)}`, d: "+18% vs ontem" },
          { i: ShoppingBag, l: "Pedidos", v: orders.length.toString(), d: "+12 vs ontem" },
          { i: Clock, l: "Tempo médio", v: "28min", d: "-3min vs ontem" },
          { i: TrendingUp, l: "Ticket médio", v: "R$ 60,42", d: "+R$ 4 vs ontem" },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center"><s.i className="h-4 w-4" /></div>
              <ArrowUpRight className="h-4 w-4 text-accent" />
            </div>
            <div className="mt-4 font-display text-3xl">{s.v}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            <div className="text-[11px] mt-2 text-accent">{s.d}</div>
          </motion.div>
        ))}
      </div>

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
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0.6} />
                <stop offset="95%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0} />
              </linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 50)" vertical={false} />
              <XAxis dataKey="d" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="v" stroke="oklch(0.68 0.21 38)" strokeWidth={2} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <FunnelWidget ordersToday={Math.max(ordersToday, 18)} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Canais de venda</h3>
          <p className="text-xs text-muted-foreground mb-4">Origem dos pedidos</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={channelData} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {channelData.map((c) => <Cell key={c.name} fill={c.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-3 text-xs">
            {channelData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</div>
                <span className="font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Mais vendidos</h3>
          <p className="text-xs text-muted-foreground mb-4">Últimos 7 dias</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={top} layout="vertical" margin={{ left: 10 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} width={70} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Bar dataKey="pedidos" fill="oklch(0.82 0.18 88)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Pedidos por horário</h3>
          <p className="text-xs text-muted-foreground mb-4">Hoje</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 50)" vertical={false} />
              <XAxis dataKey="h" stroke="oklch(0.72 0.04 80)" fontSize={11} />
              <YAxis stroke="oklch(0.72 0.04 80)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Bar dataKey="p" fill="oklch(0.68 0.21 38)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { i: DollarSign, l: "Faturamento hoje", v: `R$ ${totalToday.toFixed(0)}`, d: "+18% vs ontem" },
          { i: ShoppingBag, l: "Pedidos", v: orders.length.toString(), d: "+12 vs ontem" },
          { i: Clock, l: "Tempo médio", v: "28min", d: "-3min vs ontem" },
          { i: TrendingUp, l: "Ticket médio", v: "R$ 60,42", d: "+R$ 4 vs ontem" },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center"><s.i className="h-4 w-4" /></div>
              <ArrowUpRight className="h-4 w-4 text-accent" />
            </div>
            <div className="mt-4 font-display text-3xl">{s.v}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            <div className="text-[11px] mt-2 text-accent">{s.d}</div>
          </motion.div>
        ))}
      </div>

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
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0.6} />
                <stop offset="95%" stopColor="oklch(0.68 0.21 38)" stopOpacity={0} />
              </linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 50)" vertical={false} />
              <XAxis dataKey="d" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="v" stroke="oklch(0.68 0.21 38)" strokeWidth={2} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Canais de venda</h3>
          <p className="text-xs text-muted-foreground mb-4">Origem dos pedidos</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={channelData} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {channelData.map((c) => <Cell key={c.name} fill={c.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-3 text-xs">
            {channelData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</div>
                <span className="font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Mais vendidos</h3>
          <p className="text-xs text-muted-foreground mb-4">Últimos 7 dias</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={top} layout="vertical" margin={{ left: 10 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="oklch(0.72 0.04 80)" fontSize={11} tickLine={false} axisLine={false} width={70} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Bar dataKey="pedidos" fill="oklch(0.82 0.18 88)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Pedidos por horário</h3>
          <p className="text-xs text-muted-foreground mb-4">Hoje</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 50)" vertical={false} />
              <XAxis dataKey="h" stroke="oklch(0.72 0.04 80)" fontSize={11} />
              <YAxis stroke="oklch(0.72 0.04 80)" fontSize={11} />
              <Tooltip contentStyle={{ background: "oklch(0.21 0.025 50)", border: "1px solid oklch(0.3 0.03 50)", borderRadius: 12 }} />
              <Bar dataKey="p" fill="oklch(0.68 0.21 38)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ───────── PEDIDOS ───────── */
function PedidosTab() {
  const orders = useStore((s) => s.orders);
  const setStatus = useStore((s) => s.setOrderStatus);
  const drivers = useStore((s) => s.drivers);
  const currentAdmin = useStore((s) => s.currentAdmin);
  const canWrite = useCan("orders.write");
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const filtered = orders.filter((o) => filter === "all" || o.status === filter);

  const change = (id: string, code: string, status: OrderStatus, driverId?: string) => {
    setStatus(id, status, driverId);
    auditService.log({ actor: currentAdmin?.name ?? "Admin", action: `Mudou status para "${status}"`, target: code });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="Buscar pedido, cliente..." className="w-full h-10 rounded-lg bg-card border border-border pl-9 pr-3 text-sm outline-none focus:border-primary" />
        </div>
        {(["all", "Recebido", "Preparando", "Pronto", "Em rota", "Entregue"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 h-9 rounded-full text-xs font-semibold border ${filter === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
            {f === "all" ? "Todos" : f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-primary/10 grid place-items-center text-primary font-display text-lg">{o.code.slice(1, 3)}</div>
                <div>
                  <div className="font-semibold">{o.code} · {o.customer.name}</div>
                  <div className="text-xs text-muted-foreground">{o.items.length} itens · {Math.floor((Date.now() - o.createdAt) / 60000)}min · {o.payment}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl text-primary">R${o.total.toFixed(2)}</div>
                <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${statusColor[o.status]}`}>{o.status}</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3 w-3" /> {o.customer.address}
            </div>
            {canWrite && (
              <div className="mt-4 flex flex-wrap gap-2">
                {o.status === "Recebido" && <button onClick={() => change(o.id, o.code, "Preparando")} className="text-xs h-9 px-3 rounded-full bg-accent text-accent-foreground font-semibold">→ Preparar</button>}
                {o.status === "Preparando" && <button onClick={() => change(o.id, o.code, "Pronto")} className="text-xs h-9 px-3 rounded-full bg-cheese text-charcoal font-semibold">→ Pronto</button>}
                {o.status === "Pronto" && (
                  <select onChange={(e) => change(o.id, o.code, "Em rota", e.target.value)} className="text-xs h-9 px-3 rounded-full bg-primary text-primary-foreground font-semibold">
                    <option>Atribuir motoboy...</option>
                    {drivers.filter((d) => d.online).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                )}
                {o.status === "Em rota" && <button onClick={() => change(o.id, o.code, "Entregue")} className="text-xs h-9 px-3 rounded-full bg-secondary font-semibold">→ Entregue</button>}
                <Link to="/pedido/$id" params={{ id: o.id }} className="text-xs h-9 px-3 rounded-full border border-border flex items-center gap-1.5 hover:border-primary/60">
                  <Eye className="h-3 w-3" /> Detalhes
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── CARDÁPIO ───────── */
function CardapioTab() {
  const canWrite = useCan("menu.write");
  return (
    <div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="Buscar produto..." className="w-full h-10 rounded-lg bg-card border border-border pl-9 pr-3 text-sm outline-none" />
        </div>
        {canWrite && (
          <button className="rounded-full bg-primary text-primary-foreground h-10 px-5 text-sm font-semibold flex items-center gap-2 shadow-glow">
            <Plus className="h-4 w-4" /> Novo produto
          </button>
        )}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {burgers.map((b) => (
          <div key={b.id} className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="relative aspect-[16/10]" style={{ background: `radial-gradient(circle at 50% 60%, ${b.accent}40, transparent 65%)` }}>
              <img src={b.image} alt={b.name} className="absolute inset-0 m-auto h-[88%] object-contain" />
              {canWrite && (
                <div className="absolute top-2 right-2 flex gap-1">
                  <button aria-label="Editar" className="h-8 w-8 rounded-md bg-background/70 backdrop-blur grid place-items-center hover:bg-primary hover:text-primary-foreground"><Edit className="h-3 w-3" /></button>
                  <button aria-label="Excluir" className="h-8 w-8 rounded-md bg-background/70 backdrop-blur grid place-items-center hover:bg-destructive hover:text-destructive-foreground"><Trash2 className="h-3 w-3" /></button>
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{b.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{b.description}</p>
                </div>
                <div className="font-display text-lg text-primary">R${b.price}</div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-primary" /> Disponível</label>
                <span className="text-muted-foreground">{b.calories} kcal · {b.prepMin}min</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── COZINHA ───────── */
function CozinhaTab() {
  const orders = useStore((s) => s.orders.filter((o) => o.status === "Preparando" || o.status === "Recebido"));
  const setStatus = useStore((s) => s.setOrderStatus);
  const canWrite = useCan("kitchen.write");
  const currentAdmin = useStore((s) => s.currentAdmin);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {orders.length === 0 && <div className="col-span-full text-center py-12 text-muted-foreground">Nenhum pedido na cozinha agora 🔥</div>}
      {orders.map((o) => {
        const min = Math.floor((Date.now() - o.createdAt) / 60000);
        const urgent = min > 15;
        return (
          <motion.div key={o.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`rounded-2xl border p-5 ${urgent ? "border-destructive/60 bg-destructive/5" : "border-border bg-card"}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-display text-2xl text-primary">{o.code}</div>
                <div className="text-xs text-muted-foreground">{o.customer.name}</div>
              </div>
              <div className={`text-right ${urgent ? "text-destructive" : ""}`}>
                <Clock className="h-4 w-4 inline" />
                <div className="font-display text-xl">{min}min</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {o.items.map((i) => (
                <div key={i.id} className="flex items-center gap-2 text-sm">
                  <span className="h-6 w-6 rounded-md bg-primary/10 text-primary grid place-items-center font-bold text-xs">{i.qty}</span>
                  <span>{i.burger.name}</span>
                </div>
              ))}
            </div>
            {canWrite && (
              <button onClick={() => { setStatus(o.id, "Pronto"); auditService.log({ actor: currentAdmin?.name ?? "Cozinha", action: "Marcou como pronto", target: o.code }); }} className="mt-4 w-full rounded-xl bg-gradient-ember text-primary-foreground min-h-12 font-semibold shadow-glow flex items-center justify-center gap-2">
                <ChefHat className="h-4 w-4" /> Marcar como pronto
              </button>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/* ───────── CLIENTES ───────── */
function ClientesTab() {
  const customers = useStore((s) => s.customers);
  const orders = useStore((s) => s.orders);

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="p-4 flex items-center justify-between border-b border-border flex-wrap gap-2">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input placeholder="Buscar cliente..." className="w-full h-10 rounded-lg bg-background border border-border pl-9 pr-3 text-sm outline-none" />
        </div>
        <button className="text-sm text-primary flex items-center gap-1.5"><Filter className="h-4 w-4" /> Filtros</button>
      </div>
      <div className="divide-y divide-border">
        {customers.map((c) => {
          const cOrders = orders.filter((o) => o.customer.id === c.id);
          const spent = cOrders.reduce((a, o) => a + o.total, 0);
          return (
            <div key={c.id} className="p-4 flex items-center gap-4 hover:bg-secondary/30">
              <div className="h-11 w-11 rounded-full bg-gradient-ember grid place-items-center font-bold text-primary-foreground shrink-0">{c.name[0]}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">{c.name}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-3 mt-0.5 flex-wrap">
                  <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {c.phone}</span>
                  <span className="hidden sm:flex items-center gap-1"><MapPin className="h-3 w-3" /> {c.address}</span>
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-xs text-muted-foreground">{cOrders.length} pedidos</div>
                <div className="font-display text-lg text-primary">R${spent.toFixed(0)}</div>
              </div>
              <button aria-label="Mais" className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── MOTOBOYS ───────── */
function MotoboysTab() {
  const drivers = useStore((s) => s.drivers);
  const toggle = useStore((s) => s.toggleDriverOnline);
  const orders = useStore((s) => s.orders);
  const canWrite = useCan("drivers.write");

  return (
    <div>
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Stat icon={Bike} label="Online" value={drivers.filter((d) => d.online).length.toString()} />
        <Stat icon={Truck} label="Entregas hoje" value="34" />
        <Stat icon={Star} label="Nota média" value="4.8" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {drivers.map((d) => {
          const active = orders.find((o) => o.driverId === d.id && o.status === "Em rota");
          return (
            <div key={d.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-12 w-12 rounded-full bg-gradient-ember grid place-items-center font-display text-xl text-primary-foreground">{d.name[0]}</div>
                  <span className={`absolute -bottom-0 -right-0 h-3.5 w-3.5 rounded-full border-2 border-card ${d.online ? "bg-accent" : "bg-muted"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.vehicle}</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <Mini label="Entregas" value={d.deliveries.toString()} />
                <Mini label="Nota" value={d.rating.toFixed(1)} />
                <Mini label="Placa" value={d.plate} />
              </div>
              {active && (
                <div className="mt-3 p-2 rounded-lg bg-primary/10 border border-primary/30 text-xs text-primary">
                  Em rota: {active.code} → {active.customer.name}
                </div>
              )}
              {canWrite && (
                <button onClick={() => toggle(d.id)} className={`mt-3 w-full rounded-full h-10 text-xs font-semibold ${d.online ? "bg-secondary" : "bg-primary text-primary-foreground"}`}>
                  {d.online ? "Colocar offline" : "Colocar online"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Bike; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 flex items-center gap-4">
      <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary grid place-items-center"><Icon className="h-5 w-5" /></div>
      <div>
        <div className="font-display text-2xl">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}
function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-secondary p-2">
      <div className="font-display text-sm">{value}</div>
      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
