// Configurações da loja / RBAC / Auditoria — bloco do admin
import { useState } from "react";
import { motion } from "motion/react";
import { Store, Truck, CreditCard, Award, Save, MapPin, Shield, History, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { ROLE_LABELS } from "@/lib/permissions";
import { auditService } from "@/services/audit.service";
import type { ShippingZone } from "@/data/types";

export function ConfigTab() {
  const settings = useStore((s) => s.settings);
  const update = useStore((s) => s.updateSettings);
  const admins = useStore((s) => s.admins);
  const currentAdmin = useStore((s) => s.currentAdmin);
  const setCurrentAdmin = useStore((s) => s.setCurrentAdmin);
  const audit = useStore((s) => s.audit);

  const [tab, setTab] = useState<"loja" | "frete" | "pagamentos" | "permissoes" | "auditoria">("loja");
  const [form, setForm] = useState(settings);

  const save = () => {
    update(form);
    auditService.log({ actor: currentAdmin?.name ?? "Admin", action: "Atualizou configurações", target: tab });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap gap-1 p-1 bg-card border border-border rounded-full w-fit">
        {([
          ["loja", Store, "Loja"], ["frete", Truck, "Frete"],
          ["pagamentos", CreditCard, "Pagamentos"], ["permissoes", Shield, "Permissões"],
          ["auditoria", History, "Auditoria"],
        ] as const).map(([k, I, l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`px-4 h-9 rounded-full text-xs font-semibold flex items-center gap-1.5 ${tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            <I className="h-3.5 w-3.5" /> {l}
          </button>
        ))}
      </div>

      {tab === "loja" && (
        <Section icon={Store} title="Informações da loja">
          <Inp label="Nome" value={form.name} onChange={(v) => setForm({ ...form, name: v })} full />
          <Inp label="Telefone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <Inp label="WhatsApp" value={form.whatsapp} onChange={(v) => setForm({ ...form, whatsapp: v })} />
          <Inp label="Endereço" value={form.address} onChange={(v) => setForm({ ...form, address: v })} full />
          <Inp label="Horário" value={form.hours} onChange={(v) => setForm({ ...form, hours: v })} full />
          <Inp label="CEP da loja" value={form.storeCep} onChange={(v) => setForm({ ...form, storeCep: v })} />
          <SaveBtn onClick={save} />
        </Section>
      )}

      {tab === "frete" && (
        <Section icon={Truck} title="Regras de entrega">
          <Inp label="Taxa base (R$)" value={String(form.shipping.baseFee)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, baseFee: +v || 0 } })} />
          <Inp label="Valor por km (R$)" value={String(form.shipping.perKm)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, perKm: +v || 0 } })} />
          <Inp label="Raio máximo (km)" value={String(form.shipping.maxRadiusKm)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, maxRadiusKm: +v || 0 } })} />
          <Inp label="Frete grátis acima de (R$)" value={String(form.shipping.freeAbove)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, freeAbove: +v || 0 } })} />
          <Inp label="Pedido mínimo (R$)" value={String(form.shipping.minOrder)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, minOrder: +v || 0 } })} />
          <Inp label="Tempo base de entrega (min)" value={String(form.shipping.etaMin)} onChange={(v) => setForm({ ...form, shipping: { ...form.shipping, etaMin: +v || 0 } })} />

          <div className="sm:col-span-2 mt-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-primary" /> Bairros com taxa fixa
              </h4>
              <button onClick={() => setForm({ ...form, shipping: { ...form.shipping, zones: [...form.shipping.zones, { id: crypto.randomUUID(), neighborhood: "", price: 0 }] } })}
                className="text-xs text-primary flex items-center gap-1"><Plus className="h-3 w-3" /> Adicionar</button>
            </div>
            <div className="space-y-2">
              {form.shipping.zones.map((z, idx) => (
                <div key={z.id} className="flex gap-2 items-center">
                  <input value={z.neighborhood} onChange={(e) => {
                    const zones = [...form.shipping.zones]; zones[idx] = { ...z, neighborhood: e.target.value };
                    setForm({ ...form, shipping: { ...form.shipping, zones } });
                  }} placeholder="Bairro" className="flex-1 h-10 rounded-lg bg-background border border-border px-3 text-sm" />
                  <input value={z.price} onChange={(e) => {
                    const zones = [...form.shipping.zones]; zones[idx] = { ...z, price: +e.target.value || 0 };
                    setForm({ ...form, shipping: { ...form.shipping, zones } });
                  }} type="number" placeholder="R$" className="w-24 h-10 rounded-lg bg-background border border-border px-3 text-sm" />
                  <button onClick={() => setForm({ ...form, shipping: { ...form.shipping, zones: form.shipping.zones.filter((_: ShippingZone, i: number) => i !== idx) } })} className="h-10 w-10 grid place-items-center rounded-lg text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <SaveBtn onClick={save} />
        </Section>
      )}

      {tab === "pagamentos" && (
        <Section icon={CreditCard} title="Métodos aceitos">
          <div className="sm:col-span-2 space-y-2">
            {(["Pix", "Cartão", "Dinheiro"] as const).map((p) => (
              <label key={p} className="flex items-center gap-2 text-sm p-3 rounded-xl bg-background border border-border">
                <input type="checkbox" checked={form.payments.includes(p)} onChange={(e) => {
                  const payments = e.target.checked ? [...new Set([...form.payments, p])] : form.payments.filter((x) => x !== p);
                  setForm({ ...form, payments });
                }} className="accent-primary h-4 w-4" />
                {p}
              </label>
            ))}
          </div>
          <Inp label="Cashback (%)" value={String(form.cashbackPercent)} onChange={(v) => setForm({ ...form, cashbackPercent: +v || 0 })} />
          <SaveBtn onClick={save} />
        </Section>
      )}

      {tab === "permissoes" && (
        <Section icon={Shield} title="Usuários e permissões">
          <div className="sm:col-span-2">
            <p className="text-xs text-muted-foreground mb-3">Trocar o usuário ativo para testar permissões diferentes (demo):</p>
            <div className="space-y-2">
              {admins.map((a) => (
                <button key={a.id} onClick={() => { setCurrentAdmin(a.id); auditService.log({ actor: a.name, action: "Login como " + ROLE_LABELS[a.role] }); }}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition ${currentAdmin?.id === a.id ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/40"}`}>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-ember grid place-items-center font-bold text-primary-foreground">{a.name[0]}</div>
                    <div>
                      <div className="font-semibold text-sm">{a.name}</div>
                      <div className="text-xs text-muted-foreground">{a.email}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full ${currentAdmin?.id === a.id ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{ROLE_LABELS[a.role]}</span>
                </button>
              ))}
            </div>
          </div>
        </Section>
      )}

      {tab === "auditoria" && (
        <Section icon={History} title="Log de ações">
          <div className="sm:col-span-2 -mx-2">
            <div className="space-y-1">
              {audit.length === 0 && <p className="text-center text-muted-foreground py-8">Nenhuma ação registrada ainda.</p>}
              {audit.map((e) => (
                <div key={e.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/40">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary grid place-items-center text-xs font-bold">{e.actor[0]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm"><span className="font-semibold">{e.actor}</span> · {e.action}{e.target && <> → <span className="text-primary">{e.target}</span></>}</div>
                    <div className="text-[10px] text-muted-foreground">{new Date(e.at).toLocaleString("pt-BR")}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ icon: Icon, title, children }: { icon: typeof Store; title: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-display text-xl flex items-center gap-2 mb-4"><Icon className="h-5 w-5 text-primary" />{title}</h2>
      <div className="grid sm:grid-cols-2 gap-3">{children}</div>
    </motion.div>
  );
}
function Inp({ label, value, onChange, full }: { label: string; value: string; onChange: (v: string) => void; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full h-11 rounded-xl bg-background border border-border px-4 text-sm outline-none focus:border-primary" />
    </div>
  );
}
function SaveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="sm:col-span-2 mt-2 rounded-full bg-gradient-ember text-primary-foreground px-8 h-12 font-semibold shadow-glow flex items-center justify-center gap-2 w-full sm:w-fit">
      <Save className="h-4 w-4" /> Salvar alterações
    </button>
  );
}
