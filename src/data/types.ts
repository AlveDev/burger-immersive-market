// ============================================================
// CONTRATOS PÚBLICOS — usados pelos componentes via /services
// Qualquer adapter (mock, Firebase, REST) DEVE implementar
// esta interface. Trocar de backend = trocar de adapter.
// ============================================================

import type { Burger } from "@/lib/burgers";

export type { Burger };

export type Role = "super_admin" | "gerente" | "cozinha" | "atendente";

export type Permission =
  | "dashboard.view"
  | "orders.view" | "orders.write"
  | "menu.view" | "menu.write"
  | "kitchen.view" | "kitchen.write"
  | "customers.view"
  | "drivers.view" | "drivers.write"
  | "settings.view" | "settings.write"
  | "audit.view";

export type CartItem = {
  id: string;
  burger: Burger;
  qty: number;
  notes?: string;
  extras?: string[];
};

export type OrderStatus =
  | "Recebido" | "Preparando" | "Pronto"
  | "Em rota" | "Entregue" | "Cancelado";

export type PaymentMethod = "Pix" | "Cartão" | "Dinheiro";

export type Order = {
  id: string;
  code: string;
  createdAt: number;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  payment: PaymentMethod;
  paymentStatus?: "pending" | "paid";
  driverId?: string;
  rating?: number;
  estimatedMin: number;
  destination?: { lat: number; lng: number };
  changeFor?: number;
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
  lat?: number;
  lng?: number;
};

export type Review = {
  id: string;
  burgerId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
};

export type AuditEntry = {
  id: string;
  at: number;
  actor: string;
  action: string;
  target?: string;
  meta?: Record<string, unknown>;
};

export type ShippingZone = {
  id: string;
  neighborhood: string;
  price: number;
};

export type StoreSettings = {
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  storeOpen: boolean;
  storeCep: string;
  storeLat: number;
  storeLng: number;
  shipping: {
    baseFee: number;
    perKm: number;
    maxRadiusKm: number;
    freeAbove: number;
    minOrder: number;
    etaMin: number;
    zones: ShippingZone[];
  };
  payments: PaymentMethod[];
  cashbackPercent: number;
};

// Callback de subscription — espelha a API onSnapshot do Firestore
export type Unsubscribe = () => void;

// ============================================================
// Interface única que TODOS os adapters devem implementar
// ============================================================
export interface DataAdapter {
  // Auth (cliente)
  signIn(phone: string): Promise<Customer | null>;
  signUp(data: Omit<Customer, "id" | "createdAt">): Promise<Customer>;
  signOut(): Promise<void>;
  getCurrentUser(): Customer | null;

  // Menu
  listBurgers(): Promise<Burger[]>;
  getBurger(id: string): Promise<Burger | null>;

  // Orders
  listOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | null>;
  placeOrder(input: Omit<Order, "id" | "code" | "createdAt" | "status" | "estimatedMin">): Promise<Order>;
  updateOrderStatus(id: string, status: OrderStatus, driverId?: string): Promise<void>;
  markOrderPaid(id: string): Promise<void>;
  rateOrder(id: string, rating: number): Promise<void>;
  subscribeOrders(cb: (orders: Order[]) => void): Unsubscribe;

  // Customers
  listCustomers(): Promise<Customer[]>;

  // Drivers
  listDrivers(): Promise<Driver[]>;
  signInDriver(phone: string): Promise<Driver | null>;
  signOutDriver(): Promise<void>;
  getCurrentDriver(): Driver | null;
  toggleDriverOnline(id: string): Promise<void>;
  updateDriverLocation(id: string, lat: number, lng: number): Promise<void>;

  // Reviews
  listReviews(burgerId?: string): Promise<Review[]>;

  // Settings
  getSettings(): Promise<StoreSettings>;
  updateSettings(patch: Partial<StoreSettings>): Promise<StoreSettings>;

  // Admin / RBAC
  getCurrentAdmin(): AdminUser | null;
  setCurrentAdmin(adminId: string): Promise<void>;
  listAdmins(): Promise<AdminUser[]>;

  // Audit
  logAudit(entry: Omit<AuditEntry, "id" | "at">): Promise<void>;
  listAudit(): Promise<AuditEntry[]>;
}
