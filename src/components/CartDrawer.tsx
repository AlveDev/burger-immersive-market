import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X, Flame } from "lucide-react";
import { useStore, cartSelectors } from "@/lib/store";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cart = useStore((s) => s.cart);
  const subtotal = useStore(cartSelectors.subtotal);
  const updateQty = useStore((s) => s.updateQty);
  const remove = useStore((s) => s.removeFromCart);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm z-50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] z-50 bg-background border-l border-border flex flex-col"
          >
            <header className="h-16 px-5 flex items-center justify-between border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-primary" />
                <h2 className="font-display text-xl tracking-wide">SEU PEDIDO</h2>
              </div>
              <button onClick={onClose} className="h-9 w-9 grid place-items-center rounded-full hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </header>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="h-20 w-20 rounded-full bg-gradient-ember grid place-items-center shadow-glow mb-4">
                  <Flame className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl">Carrinho vazio</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-xs">
                  Que tal explorar o catálogo 3D e adicionar seu próximo lanche?
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 rounded-full bg-primary text-primary-foreground px-6 h-11 text-sm font-semibold shadow-glow"
                >
                  Ver cardápio
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-card border border-border/60">
                      <div
                        className="h-16 w-16 shrink-0 rounded-lg grid place-items-center"
                        style={{ background: `radial-gradient(circle, ${item.burger.accent}40, transparent)` }}
                      >
                        <img src={item.burger.image} alt="" className="h-14 w-14 object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{item.burger.name}</div>
                        <div className="text-xs text-muted-foreground">R${item.burger.price.toFixed(2)} un.</div>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => updateQty(item.id, item.qty - 1)} className="h-7 w-7 grid place-items-center rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center font-semibold text-sm">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, item.qty + 1)} className="h-7 w-7 grid place-items-center rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground">
                            <Plus className="h-3 w-3" />
                          </button>
                          <button onClick={() => remove(item.id)} className="ml-auto h-7 w-7 grid place-items-center rounded-md text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="font-display text-lg text-primary">
                        R${(item.burger.price * item.qty).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="border-t border-border p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-display text-2xl text-primary">R${subtotal.toFixed(2)}</span>
                  </div>
                  <Link
                    to="/checkout"
                    onClick={onClose}
                    className="block text-center rounded-full bg-gradient-ember text-primary-foreground h-12 leading-[3rem] font-semibold shadow-glow hover:brightness-110"
                  >
                    Finalizar pedido →
                  </Link>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
