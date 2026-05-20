import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Flame, Clock, MapPin, ShieldCheck, Truck, Star, ChevronDown } from "lucide-react";
import { Header } from "@/components/Header";
import { SwipeCatalog } from "@/components/SwipeCatalog";
import { MenuGrid } from "@/components/MenuGrid";
import { useStore, cartSelectors } from "@/lib/store";
import { STORE_INFO } from "@/lib/store-info";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MHouse Burguer — A experiência de pedir, reinventada" },
      { name: "description", content: "Catálogo 3D imersivo, pedidos por gesto e cashback. O novo jeito de pedir o melhor smash burger da cidade." },
      { property: "og:title", content: "MHouse Burguer — Imersivo" },
      { property: "og:description", content: "Catálogo 3D, swipe e cashback. Peça o seu agora." },
    ],
  }),
  component: Home,
});

function Home() {
  const count = useStore(cartSelectors.count);
  const subtotal = useStore(cartSelectors.subtotal);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-24 pb-12">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/30 px-3 py-1 text-primary">
              <Flame className="h-3 w-3" /> Aberto · 17:50 — 23:00
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Star className="h-3 w-3 fill-accent text-accent" /> 5.0 (312 avaliações)
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-balance max-w-4xl">
            Não é só um burger.
            <span className="block text-primary">É uma experiência.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground">
            Conheça nosso catálogo imersivo: gire, arraste e monte seu pedido como nunca. Smash burgers selados na hora, cashback de 2% e entrega rápida.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#catalogo" className="inline-flex items-center gap-2 rounded-full bg-gradient-ember text-primary-foreground px-6 h-12 font-semibold shadow-glow hover:brightness-110 transition">
              <Flame className="h-4 w-4" /> Explorar em 3D
            </a>
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-6 h-12 font-semibold hover:border-primary/60 transition">
              Ver cardápio completo
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { icon: Truck, label: "Entrega", value: "25-40min" },
              { icon: MapPin, label: "Retirada", value: "10min" },
              { icon: ShieldCheck, label: "Cashback", value: "2%" },
              { icon: Clock, label: "Mín. pedido", value: "R$ 20" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-card/60 backdrop-blur border border-border/60 p-4">
                <s.icon className="h-4 w-4 text-primary" />
                <div className="mt-2 font-display text-2xl">{s.value}</div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <a href="#catalogo" className="mt-12 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground animate-bounce">
            Deslize <ChevronDown className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* SWIPE 3D CATALOG */}
      <section id="catalogo" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">· Catálogo Imersivo ·</span>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl leading-[1] text-balance">
                Arraste, gire e escolha. Como nunca foi feito por aqui.
              </h2>
              <p className="mt-5 text-muted-foreground max-w-md">
                Cada burger flutua diante de você em 3D. Arraste para a direita para adicionar, para a esquerda para passar. Sem rolagens intermináveis. Sem fricção. Só fome.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  ["1", "Toque & arraste", "Interação gestual inspirada nos apps que você ama."],
                  ["2", "Visualização tridimensional", "Cada item ganha vida com profundidade, luz e brilho."],
                  ["3", "Decisão em segundos", "Menos cliques, mais pedidos. Conversão maior."],
                ].map(([n, t, d]) => (
                  <li key={n} className="flex gap-4">
                    <div className="shrink-0 h-9 w-9 rounded-full bg-primary/15 border border-primary/40 text-primary grid place-items-center font-display text-lg">{n}</div>
                    <div>
                      <div className="font-semibold">{t}</div>
                      <div className="text-sm text-muted-foreground">{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SwipeCatalog />
          </div>
        </div>
      </section>

      {/* MENU GRID */}
      <section id="menu" className="relative py-20 sm:py-28 bg-card/30 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">· Cardápio ·</span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl">Toda a casa, em um toque</h2>
            </div>
            <div className="flex gap-2 text-sm">
              {["Todos", "Burguers", "Combos", "Bebidas", "Sobremesas"].map((c, i) => (
                <button key={c} className={`px-4 h-9 rounded-full border transition ${i === 0 ? "bg-primary text-primary-foreground border-primary" : "border-border/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <MenuGrid />
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">· A casa ·</span>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl text-balance">
            Carne selada na chapa. Pão dourado na manteiga. Sem atalhos.
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Na MHouse, cada smash é prensado na hora, em alta temperatura, para criar aquela crosta caramelizada que faz toda a diferença. Ingredientes frescos, blend exclusivo e a famosa maionese verde da casa.
          </p>

          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            {[
              { v: "+12k", l: "Pedidos entregues" },
              { v: "5.0", l: "Nota média" },
              { v: "98%", l: "Voltariam a pedir" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="font-display text-5xl text-primary">{s.v}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-fire" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-4xl sm:text-6xl text-balance">
            Sua próxima refeição está a um gesto de distância.
          </h2>
          {count > 0 ? (
            <Link to="/checkout" className="mt-6 inline-flex items-center gap-4 rounded-full bg-card border border-primary/40 px-6 py-3 shadow-glow">
              <span className="text-sm text-muted-foreground">{count} {count === 1 ? "item" : "itens"} no carrinho</span>
              <span className="font-display text-2xl text-primary">R${subtotal.toFixed(2)}</span>
              <span className="rounded-full bg-primary text-primary-foreground px-5 h-10 leading-10 text-sm font-semibold">Finalizar →</span>
            </Link>
          ) : (
            <a href="#catalogo" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 h-14 font-semibold shadow-glow">
              <Flame className="h-4 w-4" /> Começar a montar meu pedido
            </a>
          )}
        </motion.div>
      </section>

      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 md:grid-cols-3 text-sm text-muted-foreground">
          <div>
            <div className="flex items-center gap-2 text-foreground"><Flame className="h-4 w-4 text-primary" /> {STORE_INFO.name}</div>
            <p className="mt-2 text-xs">{STORE_INFO.tagline}</p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs"><Star className="h-3 w-3 fill-accent text-accent" /> {STORE_INFO.rating.toFixed(1)} · {STORE_INFO.cashbackPercent}% cashback · pedido mín. R${STORE_INFO.minOrder}</div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-foreground"><Clock className="h-4 w-4 text-primary" /> Horário</div>
            <p className="mt-2 text-xs">{STORE_INFO.hours.days} · {STORE_INFO.hours.open} às {STORE_INFO.hours.close}</p>
            <div className="mt-3 flex items-center gap-2 text-foreground"><MapPin className="h-4 w-4 text-primary" /> Localização</div>
            <p className="mt-2 text-xs">{STORE_INFO.address.street} · {STORE_INFO.address.city}/{STORE_INFO.address.state}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-foreground"><Truck className="h-4 w-4 text-primary" /> Entrega em ~{STORE_INFO.delivery.avgMinutes}min</div>
            <div className="mt-3 flex items-center gap-4 text-xs">
              <a href={STORE_INFO.instagram} target="_blank" rel="noreferrer" className="hover:text-foreground">Instagram</a>
              <a href={`https://wa.me/${STORE_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp</a>
              <a href={STORE_INFO.instadelivery} target="_blank" rel="noreferrer" className="hover:text-foreground">Instadelivery</a>
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-widest">© {new Date().getFullYear()} {STORE_INFO.name}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
