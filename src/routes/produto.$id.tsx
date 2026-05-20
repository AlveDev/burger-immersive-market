import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Star, Plus, Minus, Truck, ShieldCheck, Clock, ArrowLeft, MessageSquare, Flame } from "lucide-react";
import { Header } from "@/components/Header";
import { findBurger, relatedBurgers } from "@/lib/burgers";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/produto/$id")({
  loader: ({ params }) => {
    const burger = findBurger(params.id);
    if (!burger) throw notFound();
    return { burger };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.burger.name} — MHouse Burguer` },
      { name: "description", content: loaderData?.burger.description },
    ],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center text-center p-8">
      <div>
        <h1 className="font-display text-5xl">Item não encontrado</h1>
        <Link to="/" className="text-primary mt-4 inline-block">Voltar ao cardápio</Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { burger } = Route.useLoaderData();
  const navigate = useNavigate();
  const add = useStore((s) => s.addToCart);
  const reviews = useStore((s) => s.reviews.filter((r) => r.burgerId === burger.id));
  const related = relatedBurgers(burger.id);

  const [qty, setQty] = useState(1);
  const [cep, setCep] = useState("");
  const [shippingResult, setShippingResult] = useState<{ price: number; days: string } | null>(null);
  const [notes, setNotes] = useState("");

  const calcShipping = () => {
    if (cep.replace(/\D/g, "").length < 8) return;
    // mock based on cep last digit
    const last = parseInt(cep.replace(/\D/g, "").slice(-1)) || 0;
    setShippingResult({
      price: 6 + (last % 5),
      days: last % 2 === 0 ? "25-40 min" : "30-50 min",
    });
  };

  const handleAdd = (goCheckout = false) => {
    for (let i = 0; i < qty; i++) add(burger, 1, notes || undefined);
    if (goCheckout) navigate({ to: "/checkout" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Voltar ao cardápio
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-3xl overflow-hidden border border-border/60"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${burger.accent}50, transparent 60%), linear-gradient(180deg, oklch(0.22 0.03 50), oklch(0.13 0.02 50))`,
            }}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full blur-3xl opacity-50" style={{ background: burger.accent }} />
            <img src={burger.image} alt={burger.name} className="absolute inset-0 m-auto h-[85%] w-auto object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)] animate-float" />
            {burger.tag && (
              <div className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-background/70 backdrop-blur px-3 py-1.5 text-xs uppercase tracking-widest font-bold border border-border/60">
                <Flame className="h-3 w-3 text-primary" /> {burger.tag}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-semibold">{burger.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({reviews.length} avaliações)</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{burger.calories} kcal</span>
            </div>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl">{burger.name}</h1>
            <p className="mt-2 text-muted-foreground">{burger.tagline}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <div className="font-display text-5xl text-primary">R${burger.price.toFixed(2)}</div>
              {burger.oldPrice && (
                <div className="font-display text-2xl text-muted-foreground line-through">R${burger.oldPrice.toFixed(2)}</div>
              )}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              {burger.longDescription || burger.description}
            </p>

            {/* Ingredients */}
            <div className="mt-6">
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Ingredientes</h3>
              <div className="flex flex-wrap gap-2">
                {burger.ingredients.map((i: string) => (
                  <span key={i} className="text-xs rounded-full bg-secondary border border-border/60 px-3 py-1.5">{i}</span>
                ))}
              </div>
            </div>

            {/* Quantity + add */}
            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-card border border-border p-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-display text-xl">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button onClick={() => handleAdd(false)} className="flex-1 min-w-[180px] rounded-full bg-secondary hover:bg-card border border-border h-12 font-semibold">
                Adicionar — R${(burger.price * qty).toFixed(2)}
              </button>
              <button onClick={() => handleAdd(true)} className="flex-1 min-w-[180px] rounded-full bg-gradient-ember text-primary-foreground h-12 font-semibold shadow-glow">
                Pedir agora
              </button>
            </div>

            {/* Notes */}
            <div className="mt-4">
              <label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mb-1.5">
                <MessageSquare className="h-3 w-3" /> Observações
              </label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: sem cebola, ponto da carne, etc."
                className="w-full h-11 rounded-xl bg-card border border-border px-4 text-sm focus:border-primary outline-none"
              />
            </div>

            {/* Shipping */}
            <div className="mt-6 p-4 rounded-2xl border border-border bg-card">
              <h3 className="font-semibold flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Calcular entrega</h3>
              <div className="mt-3 flex gap-2">
                <input
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="Seu CEP"
                  className="flex-1 h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary"
                />
                <button onClick={calcShipping} className="rounded-xl bg-primary text-primary-foreground px-5 h-11 font-semibold text-sm">
                  Calcular
                </button>
              </div>
              {shippingResult && (
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-lg bg-secondary p-3">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Taxa</div>
                    <div className="font-display text-xl text-primary">R${shippingResult.price.toFixed(2)}</div>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Tempo</div>
                    <div className="font-display text-xl">{shippingResult.days}</div>
                  </div>
                </div>
              )}
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5"><Clock className="h-3 w-3 text-primary" />Rápido</div>
                <div className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-primary" />Garantia</div>
                <div className="flex items-center gap-1.5"><Flame className="h-3 w-3 text-primary" />Quentinho</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16">
          <h2 className="font-display text-3xl mb-6">Avaliações</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.length === 0 ? (
              <p className="text-muted-foreground">Seja o primeiro a avaliar.</p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-gradient-ember grid place-items-center font-bold text-primary-foreground text-sm">
                        {r.author[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{r.author}</div>
                        <div className="text-[11px] text-muted-foreground">{r.date}</div>
                      </div>
                    </div>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related */}
        <section className="mt-16">
          <h2 className="font-display text-3xl mb-6">Você também pode gostar</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((b) => (
              <Link
                key={b.id}
                to="/produto/$id"
                params={{ id: b.id }}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/60 transition"
              >
                <div className="relative aspect-square" style={{ background: `radial-gradient(circle at 50% 60%, ${b.accent}40, transparent 65%)` }}>
                  <img src={b.image} alt={b.name} className="absolute inset-0 m-auto h-[85%] w-auto object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">{b.name}</h3>
                    <span className="font-display text-lg text-primary">R${b.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{b.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
