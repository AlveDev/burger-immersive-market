// Modal de criação/edição de produto com tratamento automático de imagem
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, Wand2, Loader2 } from "lucide-react";
import type { Burger, Category } from "@/lib/burgers";
import { treatProductImage, pickAccent } from "@/lib/image-treatment";

type Props = {
  open: boolean;
  initial?: Burger | null;
  onClose: () => void;
  onSave: (b: Burger) => void;
};

const CATEGORIES: Category[] = ["Burguers", "Combos", "Porções", "Bebidas", "Sobremesas", "Kids", "Molhos", "Açaí", "Milk Shake"];

export function ProductFormModal({ open, initial, onClose, onSave }: Props) {
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [calories, setCalories] = useState<number>(500);
  const [prepMin, setPrepMin] = useState<number>(12);
  const [category, setCategory] = useState<Category>("Burguers");
  const [ingredients, setIngredients] = useState("");
  const [image, setImage] = useState<string>("");
  const [accent, setAccent] = useState<string>("#ff7a3a");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && initial) {
      setName(initial.name); setTagline(initial.tagline); setDescription(initial.description);
      setPrice(initial.price); setCalories(initial.calories); setPrepMin(initial.prepMin);
      setCategory(initial.category); setIngredients(initial.ingredients.join(", "));
      setImage(initial.image); setAccent(initial.accent);
    } else if (open) {
      setName(""); setTagline(""); setDescription(""); setPrice(0);
      setCalories(500); setPrepMin(12); setCategory("Burguers");
      setIngredients(""); setImage(""); setAccent("#ff7a3a");
    }
  }, [open, initial]);

  const handleFile = async (file: File) => {
    setBusy(true);
    try {
      const treated = await treatProductImage(file);
      setImage(treated);
      const a = await pickAccent(treated);
      setAccent(a);
    } finally { setBusy(false); }
  };

  const submit = () => {
    if (!name || price <= 0 || !image) return;
    const b: Burger = {
      id: initial?.id ?? `usr-${crypto.randomUUID().slice(0, 8)}`,
      name, tagline: tagline || description.slice(0, 60),
      description,
      longDescription: description,
      price, calories, rating: initial?.rating ?? 4.8,
      image, accent,
      ingredients: ingredients.split(",").map((s) => s.trim()).filter(Boolean),
      category, prepMin, servings: 1, available: true,
    };
    onSave(b);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
            className="fixed inset-x-0 sm:inset-x-auto sm:right-6 top-6 bottom-6 sm:w-[640px] z-50 bg-card border border-border rounded-3xl shadow-elegant overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <h3 className="font-display text-2xl">{initial ? "Editar produto" : "Novo produto"}</h3>
                <p className="text-xs text-muted-foreground">A imagem é tratada automaticamente para combinar com os mocks.</p>
              </div>
              <button onClick={onClose} aria-label="Fechar" className="h-9 w-9 rounded-full hover:bg-secondary grid place-items-center"><X className="h-4 w-4" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* IMAGE */}
              <div
                onClick={() => fileRef.current?.click()}
                className="relative aspect-[16/10] rounded-2xl border-2 border-dashed border-border hover:border-primary/60 cursor-pointer overflow-hidden grid place-items-center"
                style={image ? { background: `radial-gradient(circle at 50% 60%, ${accent}55, transparent 65%), oklch(0.18 0.02 50)` } : undefined}
              >
                {image ? (
                  <img src={image} alt="preview" className="absolute inset-0 m-auto h-[88%] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]" />
                ) : (
                  <div className="text-center text-muted-foreground">
                    <Upload className="h-7 w-7 mx-auto mb-1.5" />
                    <div className="text-sm">Clique para enviar foto do produto</div>
                    <div className="text-[11px] flex items-center justify-center gap-1 mt-1"><Wand2 className="h-3 w-3" /> Fundo removido + halo automático</div>
                  </div>
                )}
                {busy && (
                  <div className="absolute inset-0 bg-background/70 backdrop-blur-sm grid place-items-center">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </div>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Nome">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="X-Especial" className={inp} />
                </Field>
                <Field label="Categoria">
                  <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className={inp}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Subtítulo curto">
                  <input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="O queridinho dos clientes" className={inp} />
                </Field>
                <Field label="Preço (R$)">
                  <input type="number" min={0} step="0.5" value={price} onChange={(e) => setPrice(Number(e.target.value))} className={inp} />
                </Field>
                <Field label="Calorias (kcal)">
                  <input type="number" min={0} value={calories} onChange={(e) => setCalories(Number(e.target.value))} className={inp} />
                </Field>
                <Field label="Preparo (min)">
                  <input type="number" min={1} value={prepMin} onChange={(e) => setPrepMin(Number(e.target.value))} className={inp} />
                </Field>
              </div>

              <Field label="Descrição">
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Smash 80g, cheddar, maionese verde…" className={`${inp} h-auto py-2.5 resize-none`} />
              </Field>
              <Field label="Ingredientes (separados por vírgula)">
                <input value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="Smash 80g, Cheddar, Brioche" className={inp} />
              </Field>
              <Field label="Cor de destaque (accent)">
                <div className="flex items-center gap-3">
                  <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="h-10 w-14 rounded-lg border border-border bg-background" />
                  <span className="text-xs text-muted-foreground">Detectada da imagem</span>
                </div>
              </Field>
            </div>

            <div className="p-5 border-t border-border flex items-center justify-end gap-2">
              <button onClick={onClose} className="h-10 px-4 rounded-full border border-border text-sm">Cancelar</button>
              <button onClick={submit} disabled={!name || price <= 0 || !image}
                className="h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-glow disabled:opacity-50">
                {initial ? "Salvar" : "Publicar produto"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const inp = "w-full h-10 rounded-lg bg-background border border-border px-3 text-sm outline-none focus:border-primary";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-widest text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}
