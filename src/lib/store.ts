import { create } from "zustand";
import { persist } from "zustand/middleware";
import { burgers, type Burger } from "./burgers";

export type CartItem = {
  id: string;
  burger: Burger;
  qty: number;
  notes?: string;
  extras?: string[];
};

export type OrderStatus =
  | "Recebido"
  | "Preparando"
  | "Pronto"
  | "Em rota"
  | "Entregue"
  | "Cancelado";

export type Order = {
  id: string;
  code: string;
  createdAt: number;
  customer: { id: string; name: string; phone: string; address: string };
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  payment: "Pix" | "Cartão" | "Dinheiro";
  driverId?: string;
  rating?: number;
  estimatedMin: number;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: number;
};

export type Driver = {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  plate: string;
  online: boolean;
  rating: number;
  deliveries: number;
};

export type Review = {
  id: string;
  burgerId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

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
  { id: "r4", burgerId: "x-egg", author: "Felipe A.", rating: 5, comment: "Gema mole escorrendo, sensação ótima. Recomendo!", date: "há 3 dias" },
  { id: "r5", burgerId: "spicy", author: "Daniel C.", rating: 4, comment: "Apimentado de verdade. Para quem gosta de fogo, é perfeito.", date: "há 1 semana" },
];

function makeSeedOrders(): Order[] {
  const now = Date.now();
  return [
    {
      id: "o1", code: "#3421", createdAt: now - 1000 * 60 * 6,
      customer: seedCustomers[0],
      items: [{ id: "i1", burger: burgers[0], qty: 2 }, { id: "i2", burger: burgers[1], qty: 1 }],
      subtotal: 54, shipping: 6, total: 60,
      status: "Preparando", payment: "Pix", estimatedMin: 30,
    },
    {
      id: "o2", code: "#3420", createdAt: now - 1000 * 60 * 18,
      customer: seedCustomers[1],
      items: [{ id: "i3", burger: burgers[2], qty: 1 }, { id: "i4", burger: burgers[3], qty: 2 }],
      subtotal: 86, shipping: 8, total: 94,
      status: "Em rota", payment: "Cartão", driverId: "d1", estimatedMin: 12,
    },
    {
      id: "o3", code: "#3419", createdAt: now - 1000 * 60 * 45,
      customer: seedCustomers[2],
      items: [{ id: "i5", burger: burgers[1], qty: 1 }],
      subtotal: 24, shipping: 6, total: 30,
      status: "Entregue", payment: "Pix", driverId: "d2", estimatedMin: 28, rating: 5,
    },
  ];
}

type State = {
  // Cart
  cart: CartItem[];
  // Auth (simplified, demo)
  currentUser: Customer | null;
  // Data
  customers: Customer[];
  orders: Order[];
  drivers: Driver[];
  reviews: Review[];
  currentDriver: Driver | null;
  storeOpen: boolean;

  // Cart actions
  addToCart: (burger: Burger, qty?: number, notes?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQty: (itemId: string, qty: number) => void;
  clearCart: () => void;

  // Auth actions
  signUp: (data: Omit<Customer, "id" | "createdAt">) => Customer;
  signIn: (phone: string) => Customer | null;
  signOut: () => void;

  // Order actions
  placeOrder: (input: {
    customer: Customer; shipping: number; payment: Order["payment"];
  }) => Order;
  setOrderStatus: (orderId: string, status: OrderStatus, driverId?: string) => void;
  rateOrder: (orderId: string, rating: number) => void;

  // Driver
  signInDriver: (phone: string) => Driver | null;
  signOutDriver: () => void;
  toggleDriverOnline: (id: string) => void;

  // Store
  toggleStoreOpen: () => void;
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

      addToCart: (burger, qty = 1, notes) =>
        set((s) => {
          const existing = s.cart.find((i) => i.burger.id === burger.id && !notes);
          if (existing) {
            return {
              cart: s.cart.map((i) =>
                i.id === existing.id ? { ...i, qty: i.qty + qty } : i
              ),
            };
          }
          return {
            cart: [
              ...s.cart,
              { id: crypto.randomUUID(), burger, qty, notes },
            ],
          };
        }),
      removeFromCart: (itemId) =>
        set((s) => ({ cart: s.cart.filter((i) => i.id !== itemId) })),
      updateQty: (itemId, qty) =>
        set((s) => ({
          cart: qty <= 0
            ? s.cart.filter((i) => i.id !== itemId)
            : s.cart.map((i) => (i.id === itemId ? { ...i, qty } : i)),
        })),
      clearCart: () => set({ cart: [] }),

      signUp: (data) => {
        const customer: Customer = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((s) => ({
          customers: [customer, ...s.customers],
          currentUser: customer,
        }));
        return customer;
      },
      signIn: (phone) => {
        const c = get().customers.find((x) => x.phone === phone);
        if (c) set({ currentUser: c });
        return c ?? null;
      },
      signOut: () => set({ currentUser: null }),

      placeOrder: ({ customer, shipping, payment }) => {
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
          estimatedMin: 35,
        };
        set((s) => ({ orders: [order, ...s.orders], cart: [] }));
        // Simulate workflow advancement
        setTimeout(() => get().setOrderStatus(order.id, "Preparando"), 3000);
        setTimeout(() => get().setOrderStatus(order.id, "Pronto"), 9000);
        return order;
      },
      setOrderStatus: (orderId, status, driverId) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId ? { ...o, status, driverId: driverId ?? o.driverId } : o
          ),
        })),
      rateOrder: (orderId, rating) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, rating } : o)),
        })),

      signInDriver: (phone) => {
        const d = get().drivers.find((x) => x.phone === phone);
        if (d) set({ currentDriver: d });
        return d ?? null;
      },
      signOutDriver: () => set({ currentDriver: null }),
      toggleDriverOnline: (id) =>
        set((s) => ({
          drivers: s.drivers.map((d) => (d.id === id ? { ...d, online: !d.online } : d)),
          currentDriver:
            s.currentDriver?.id === id
              ? { ...s.currentDriver, online: !s.currentDriver.online }
              : s.currentDriver,
        })),

      toggleStoreOpen: () => set((s) => ({ storeOpen: !s.storeOpen })),
    }),
    {
      name: "mhouse-store",
      partialize: (s) => ({
        cart: s.cart,
        currentUser: s.currentUser,
        customers: s.customers,
        orders: s.orders,
        currentDriver: s.currentDriver,
      }),
    }
  )
);

export const cartSelectors = {
  count: (s: State) => s.cart.reduce((a, i) => a + i.qty, 0),
  subtotal: (s: State) => s.cart.reduce((a, i) => a + i.burger.price * i.qty, 0),
};
