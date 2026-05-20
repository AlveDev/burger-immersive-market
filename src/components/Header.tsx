import { Link } from "@tanstack/react-router";
import { Flame, ShoppingBag, LayoutDashboard } from "lucide-react";

export function Header({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative h-9 w-9 rounded-full bg-gradient-ember grid place-items-center shadow-glow">
            <Flame className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
            <span className="absolute inset-0 rounded-full bg-gradient-fire animate-ember" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-wider">MHOUSE</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Burguer · est. 2023
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#catalogo" className="hover:text-primary transition-colors">Catálogo 3D</a>
          <a href="#menu" className="hover:text-primary transition-colors">Cardápio</a>
          <a href="#sobre" className="hover:text-primary transition-colors">A casa</a>
          <Link to="/admin" className="hover:text-primary transition-colors flex items-center gap-1.5">
            <LayoutDashboard className="h-3.5 w-3.5" /> Admin
          </Link>
        </nav>

        <button className="relative inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 h-10 text-sm font-semibold hover:brightness-110 transition shadow-glow">
          <ShoppingBag className="h-4 w-4" />
          <span>Pedir</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-[10px] grid place-items-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
