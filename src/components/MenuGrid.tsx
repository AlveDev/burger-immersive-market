import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Plus, Star } from "lucide-react";
import { burgers as seedBurgers } from "@/lib/burgers";
import { useStore } from "@/lib/store";

export function MenuGrid() {
  const add = useStore((s) => s.addToCart);
  const extras = useStore((s) => s.extraBurgers);
  const burgers = [...extras, ...seedBurgers];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {burgers.map((b, i) => (
        <motion.article
          key={b.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-2xl bg-card border border-border/60 overflow-hidden shadow-card flex flex-col"
        >
          <Link
            to="/produto/$id"
            params={{ id: b.id }}
            className="relative aspect-square overflow-hidden block"
            style={{ background: `radial-gradient(circle at 50% 60%, ${b.accent}40, transparent 65%)` }}
          >
            <div className="absolute inset-0 opacity-50 blur-2xl" style={{ background: b.accent }} />
            <img
              src={b.image}
              alt={b.name}
              loading="lazy"
              className="absolute inset-0 m-auto h-[88%] w-auto object-contain group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-background/70 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
              <Star className="h-3 w-3 fill-accent text-accent" />
              {b.rating.toFixed(1)}
            </div>
          </Link>
          <div className="p-4 flex-1 flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <Link to="/produto/$id" params={{ id: b.id }} className="font-display text-xl tracking-wide hover:text-primary">
                {b.name}
              </Link>
              <div className="font-display text-xl text-primary">R${b.price}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{b.description}</p>
            <button
              onClick={() => add(b)}
              className="mt-auto pt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors h-10 text-sm font-semibold"
            >
              <Plus className="h-4 w-4" /> Adicionar
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
