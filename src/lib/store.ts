import { create } from "zustand";
import { persist } from "zustand/middleware";
import { burgers, type Burger } from "./burgers";
import type {
  AdminUser, AuditEntry, Customer, Driver, Order, OrderStatus,
  Review, StoreSettings, PaymentMethod,
} from "@/data/types";

export type CartItem = {
  id: string;
  burger: Burger;
  qty: number;
  notes?: string;
  extras?: string[];
};

export type { Order, OrderStatus, Customer, Driver, Review };

const seedCustomers: Customer[] = [
  { id: "c1", name: "Lucas Mendes", phone: "(11) 99812-4471", email: "lucas@mail.com", address: "Rua Aurora, 120", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30 },
  { id: "c2", name: "Ana Beatriz", phone: "(11) 98123-5566", email: "ana@mail.com", address: "Av. Paulista, 1500", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 14 },
  { id: "c3", name: "Pedro Sousa", phone: "(11) 99923-7711", email: "pedro@mail.com", address: "Rua das Palmeiras, 88", createdAt: Date.now() - 1000 * 60 * 60 * 24 * 60 },
];

const seedDrivers: Driver[] = [
  { id: "d1", name: "Bruno Carvalho", phone: "(11) 98711-2200", vehicle: "Honda Biz 125", plate: "FXJ-4421", online: true, rating: 4.9, deliveries: 482 },
  { id: "d2", name: "Marcos Lima", phone: "(11) 97712-9090", vehicle: "Yamaha Factor", plate: "GAR-7711", online: true, rating: 4.8, deliveries: 311 },
  { id: "d3", name: "Rafael Tavares", phone: "(11) 96612-1144", vehicle: "Honda CG 160", plate: "HJK-2299", online: false, rating: 4.7, deliveries: 220 },
];

const seedReviews: Review[] = [
  { id: "r1", burgerId: "smash-tg", author: "Carla R.", rating: 5, comment: "O smash mais bem feito que já comi. Crosta caramelizada, pão macio. Voltarei sempre!", date: "há 2 dias" },
  { id: "r2", burgerId: "smash-tg", author: "Igor P.", rating: 5, comment: "Custo-benefício absurdo. Chegou quente e rápido.", date: "há 5 dias" },
  { id: "r3", burgerId: "x-bacon", author: "Mariana S.", rating: 5, comment: "Bacon crocante de verdade, onion rings impecáveis. Top demais.", date: "há 1 dia" },
  { id: "r4", burgerId: "x-egg-bacon", author: "Felipe A.", rating: 5, comment: "Gema mole escorrendo, sensação ótima. Recomendo!", date: "há 3 dias" },
  { id: "r5", burgerId: "duplo-smash-mhb", author: "Daniel C.", rating: 4, comment: "Apimentado de verdade. Para quem gosta de fogo, é perfeito.", date: "há 1 semana" },
  { id: "r6", burgerId: "onion-bacon", author: "Beatriz L.", rating: 5, comment: "Onion bacon é vício. Os 3 onions crocantes fazem toda diferença.", date: "há 4 dias" },
  { id: "r7", burgerId: "crispy-cheddar-mhb", author: "Rodrigo M.", rating: 5, comment: "250g de cheddar empanado... sem palavras.", date: "há 1 semana" },
];

const seedAdmins: AdminUser[] = [
  { id: "a1", name: "Mateus (Proprietário)", email: "mateus@mhouse.com", role: "super_admin", active: true },
  { id: "a2", name: "Carolina Reis", email: "carol@mhouse.com", role: "gerente", active: true },
  { id: "a3", name: "Júnior (Chapeiro)", email: "junior@mhouse.com", role: "cozinha", active: true },
  { id: "a4", name: "Talita (Atendimento)", email: "talita@mhouse.com", role: "atendente", active: true },
];

const defaultSettings: StoreSettings = {
  name: "MHouse Burguer",
  phone: "(11) 9 8765-4321",
  whatsapp: "(11) 9 8765-4321",
  address: "Rua do Sabor, 123 — Centro, São Paulo/SP",
  hours: "Ter-Dom · 17:50 às 23:00",
  storeOpen: true,
  storeCep: "01001-000",
  storeLat: -23.5505,
  storeLng: -46.6333,
  shipping: {
    baseFee: 5,
    perKm: 1.5,
    maxRadiusKm: 8,
    freeAbove: 80,
    minOrder: 20,
    etaMin: 25,
    zones: [
      { id: "z1", neighborhood: "Centro", price: 5 },
      { id: "z2", neighborhood: "Sé", price: 6 },
      { id: "z3", neighborhood: "Liberdade", price: 7 },
      { id: "z4", neighborhood: "Bela Vista", price: 8 },
    ],
  },
  payments: ["Pix", "Cartão", "Dinheiro"],
  cashbackPercent: 2,
};

function makeSeedOrders(): Order[] {
  const now = Date.now();
  return [
    {
      id: "o1", code: "#3421", createdAt: now - 1000 * 60 * 6,
      customer: seedCustomers[0],
      items: [{ id: "i1", burger: burgers[0], qty: 2 }, { id: "i2", burger: burgers[1], qty: 1 }],
      subtotal: 50, shipping: 6, total: 56,
      status: "Preparando", payment: "Pix", paymentStatus: "paid", estimatedMin: 30,
    },
    {
      id: "o2", code: "#3420", createdAt: now - 1000 * 60 * 18,
      customer: seedCustomers[1],
      items: [{ id: "i3", burger: burgers[5], qty: 1 }, { id: "i4", burger: burgers[2], qty: 2 }],
      subtotal: 77, shipping: 8, total: 85,
      status: "Em rota", payment: "Cartão", paymentStatus: "paid",
      driverId: "d1", estimatedMin: 12,
      destination: { lat: -23.5489, lng: -46.6388 },
    },
    {
      id: "o3", code: "#3419", createdAt: now - 1000 * 60 * 45,
      customer: seedCustomers[2],
      items: [{ id: "i5", burger: burgers[3], qty: 1 }],
      subtotal: 30, shipping: 6, total: 36,
      status: "Entregue", payment: "Pix", paymentStatus: "paid", driverId: "d2", estimatedMin: 28, rating: 5,
    },
  ];
}

type State = {
  cart: CartItem[];
  currentUser: Customer | null;
  customers: Customer[];
  orders: Order[];
  drivers: Driver[];
  reviews: Review[];
  currentDriver: Driver | null;
  storeOpen: boolean;
  settings: StoreSettings;
  admins: AdminUser[];
  currentAdmin: AdminUser | null;
  audit: AuditEntry[];
  extraBurgers: Burger[];

  addToCart: (b: Burger, qty?: number, notes?: string) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;

  signUp: (data: Omit<Customer, "id" | "createdAt">) => Customer;
  signIn: (phone: string) => Customer | null;
  signOut: () => void;

  placeOrder: (input: { customer: Customer; shipping: number; payment: PaymentMethod; destination?: { lat: number; lng: number }; changeFor?: number }) => Order;
  placeOrderRaw: (input: Omit<Order, "id" | "code" | "createdAt" | "status" | "estimatedMin">) => Order;
  setOrderStatus: (id: string, status: OrderStatus, driverId?: string) => void;
  markOrderPaid: (id: string) => void;
  rateOrder: (id: string, rating: number) => void;

  signInDriver: (phone: string) => Driver | null;
  signOutDriver: () => void;
  toggleDriverOnline: (id: string) => void;
  updateDriverLocation: (id: string, lat: number, lng: number) => void;

  toggleStoreOpen: () => void;
  updateSettings: (patch: Partial<StoreSettings>) => void;

  setCurrentAdmin: (id: string) => void;
  logAudit: (entry: Omit<AuditEntry, "id" | "at"> | AuditEntry) => void;

  addBurger: (b: Burger) => void;
  updateBurger: (id: string, patch: Partial<Burger>) => void;
  removeBurger: (id: string) => void;
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [],
      currentUser: null,
      customers: seedCustomers,
      orders: makeSeedOrders(),
      drivers: seedDrivers,
      reviews: seedReviews,
      currentDriver: null,
      storeOpen: true,
      settings: defaultSettings,
      admins: seedAdmins,
      currentAdmin: seedAdmins[0],
      audit: [
        { id: "ev1", at: Date.now() - 60000 * 10, actor: "Mateus", action: "Atualizou cardápio", target: "Smash T,G" },
        { id: "ev2", at: Date.now() - 60000 * 30, actor: "Talita", action: "Confirmou pedido", target: "#3420" },
        { id: "ev3", at: Date.now() - 60000 * 60, actor: "Júnior", action: "Marcou como pronto", target: "#3418" },
      ],
      extraBurgers: [],

      addToCart: (burger, qty = 1, notes) =>
        set((s) => {
          const existing = s.cart.find((i) => i.burger.id === burger.id && !notes);
          if (existing) {
            return { cart: s.cart.map((i) => i.id === existing.id ? { ...i, qty: i.qty + qty } : i) };
          }
          return { cart: [...s.cart, { id: crypto.randomUUID(), burger, qty, notes }] };
        }),
      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),
      updateQty: (id, qty) => set((s) => ({
        cart: qty <= 0 ? s.cart.filter((i) => i.id !== id) : s.cart.map((i) => i.id === id ? { ...i, qty } : i),
      })),
      clearCart: () => set({ cart: [] }),

      signUp: (data) => {
        const customer: Customer = { ...data, id: crypto.randomUUID(), createdAt: Date.now() };
        set((s) => ({ customers: [customer, ...s.customers], currentUser: customer }));
        return customer;
      },
      signIn: (phone) => {
        const c = get().customers.find((x) => x.phone === phone);
        if (c) set({ currentUser: c });
        return c ?? null;
      },
      signOut: () => set({ currentUser: null }),

      placeOrder: ({ customer, shipping, payment, destination, changeFor }) => {
        const items = get().cart;
        const subtotal = items.reduce((a, i) => a + i.burger.price * i.qty, 0);
        const code = "#" + Math.floor(3422 + Math.random() * 999);
        const order: Order = {
          id: crypto.randomUUID(),
          code,
          createdAt: Date.now(),
          customer,
          items,
          subtotal,
          shipping,
          total: subtotal + shipping,
          status: "Recebido",
          payment,
          paymentStatus: payment === "Dinheiro" ? "pending" : "paid",
          estimatedMin: get().settings.shipping.etaMin + 10,
          destination,
          changeFor,
        };
        set((s) => ({ orders: [order, ...s.orders], cart: [] }));
        setTimeout(() => get().setOrderStatus(order.id, "Preparando"), 4000);
        setTimeout(() => get().setOrderStatus(order.id, "Pronto"), 12000);
        return order;
      },
      placeOrderRaw: (input) => {
        const code = "#" + Math.floor(3422 + Math.random() * 999);
        const order: Order = {
          ...input,
          id: crypto.randomUUID(),
          code,
          createdAt: Date.now(),
          status: "Recebido",
          estimatedMin: get().settings.shipping.etaMin + 10,
        };
        set((s) => ({ orders: [order, ...s.orders], cart: [] }));
        return order;
      },
      setOrderStatus: (id, status, driverId) =>
        set((s) => ({
          orders: s.orders.map((o) => o.id === id ? { ...o, status, driverId: driverId ?? o.driverId } : o),
        })),
      markOrderPaid: (id) =>
        set((s) => ({
          orders: s.orders.map((o) => o.id === id ? { ...o, paymentStatus: "paid" as const } : o),
        })),
      rateOrder: (id, rating) =>
        set((s) => ({ orders: s.orders.map((o) => o.id === id ? { ...o, rating } : o) })),

      signInDriver: (phone) => {
        const d = get().drivers.find((x) => x.phone === phone);
        if (d) set({ currentDriver: d });
        return d ?? null;
      },
      signOutDriver: () => set({ currentDriver: null }),
      toggleDriverOnline: (id) =>
        set((s) => ({
          drivers: s.drivers.map((d) => d.id === id ? { ...d, online: !d.online } : d),
          currentDriver: s.currentDriver?.id === id ? { ...s.currentDriver, online: !s.currentDriver.online } : s.currentDriver,
        })),
      updateDriverLocation: (id, lat, lng) =>
        set((s) => ({
          drivers: s.drivers.map((d) => d.id === id ? { ...d, lat, lng } : d),
          currentDriver: s.currentDriver?.id === id ? { ...s.currentDriver, lat, lng } : s.currentDriver,
        })),

      toggleStoreOpen: () =>
        set((s) => ({
          storeOpen: !s.storeOpen,
          settings: { ...s.settings, storeOpen: !s.settings.storeOpen },
        })),
      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch, shipping: { ...s.settings.shipping, ...(patch.shipping ?? {}) } } })),

      setCurrentAdmin: (id) => set((s) => ({ currentAdmin: s.admins.find((a) => a.id === id) ?? s.currentAdmin })),
      logAudit: (entry) =>
        set((s) => ({
          audit: [
            { id: crypto.randomUUID(), at: Date.now(), ...entry } as AuditEntry,
            ...s.audit,
          ].slice(0, 200),
        })),

      addBurger: (b) => set((s) => ({ extraBurgers: [b, ...s.extraBurgers] })),
      updateBurger: (id, patch) => set((s) => ({
        extraBurgers: s.extraBurgers.map((x) => x.id === id ? { ...x, ...patch } : x),
      })),
      removeBurger: (id) => set((s) => ({ extraBurgers: s.extraBurgers.filter((x) => x.id !== id) })),
    }),
    {
      name: "mhouse-store",
      partialize: (s) => ({
        cart: s.cart,
        currentUser: s.currentUser,
        customers: s.customers,
        orders: s.orders,
        currentDriver: s.currentDriver,
        settings: s.settings,
        currentAdmin: s.currentAdmin,
        audit: s.audit,
        extraBurgers: s.extraBurgers,
      }),
    }
  )
);

export const cartSelectors = {
  count: (s: State) => s.cart.reduce((a, i) => a + i.qty, 0),
  subtotal: (s: State) => s.cart.reduce((a, i) => a + i.burger.price * i.qty, 0),
};
