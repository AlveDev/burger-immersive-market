import { Link } from "@tanstack/react-router";
import { Flame, ShoppingBag, LayoutDashboard, User, Bike, PlayCircle } from "lucide-react";
import { useStore, cartSelectors } from "@/lib/store";
import { useState } from "react";
import { CartDrawer } from "./CartDrawer";

export function Header() {
  const count = useStore(cartSelectors.count);
  const user = useStore((s) => s.currentUser);
  const settings = useStore((s) => s.settings);
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative h-9 w-9 rounded-full bg-gradient-ember grid place-items-center shadow-glow">
              <Flame className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-full bg-gradient-fire animate-ember" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-wider">MHOUSE</span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Burguer · {settings.hours.split("·")[0]?.trim() || "Smash artesanal"}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm">
            <Link to="/" hash="catalogo" className="hover:text-primary transition-colors">Catálogo 360°</Link>
            <Link to="/" hash="menu" className="hover:text-primary transition-colors">Cardápio</Link>
            <Link to="/conta" className="hover:text-primary transition-colors flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> {user ? user.name.split(" ")[0] : "Entrar"}
            </Link>
            <Link to="/admin" className="hover:text-primary transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="h-3.5 w-3.5" /> Admin
            </Link>
            <Link to="/motoboy" className="hover:text-primary transition-colors flex items-center gap-1.5">
              <Bike className="h-3.5 w-3.5" /> Motoboy
            </Link>
            <Link to="/demo" className="hover:text-primary transition-colors flex items-center gap-1.5 text-accent">
              <PlayCircle className="h-3.5 w-3.5" /> Demo
            </Link>
          </nav>

          <button
            onClick={() => setOpen(true)}
            aria-label="Abrir carrinho"
            className="relative inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 min-h-11 text-sm font-semibold hover:brightness-110 transition shadow-glow"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Pedir</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-[10px] grid place-items-center font-bold">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
