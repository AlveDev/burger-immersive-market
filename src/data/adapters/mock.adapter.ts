// ============================================================
// MOCK ADAPTER — usa Zustand + localStorage como "banco"
// Implementa a interface DataAdapter — é a única coisa que
// muda quando trocamos para Firebase.
// ============================================================

import type {
  AdminUser, AuditEntry, Customer, DataAdapter, Driver, Order,
  OrderStatus, Review, StoreSettings, Unsubscribe,
} from "@/data/types";
import { useStore } from "@/lib/store";
import { burgers, findBurger } from "@/lib/burgers";

const delay = <T>(v: T, ms = 0): Promise<T> => new Promise((r) => setTimeout(() => r(v), ms));

export const mockAdapter: DataAdapter = {
  // Auth
  async signIn(phone) {
    return delay(useStore.getState().signIn(phone));
  },
  async signUp(data) {
    return delay(useStore.getState().signUp(data));
  },
  async signOut() {
    useStore.getState().signOut();
  },
  getCurrentUser() {
    return useStore.getState().currentUser;
  },

  // Menu
  async listBurgers() { return delay(burgers); },
  async getBurger(id) { return delay(findBurger(id) ?? null); },

  // Orders
  async listOrders() { return delay(useStore.getState().orders); },
  async getOrder(id) { return delay(useStore.getState().orders.find((o) => o.id === id) ?? null); },
  async placeOrder(input) {
    const order = useStore.getState().placeOrderRaw(input as Order);
    return order;
  },
  async updateOrderStatus(id, status, driverId) {
    useStore.getState().setOrderStatus(id, status as OrderStatus, driverId);
  },
  async markOrderPaid(id) {
    useStore.getState().markOrderPaid(id);
  },
  async rateOrder(id, rating) {
    useStore.getState().rateOrder(id, rating);
  },
  subscribeOrders(cb): Unsubscribe {
    cb(useStore.getState().orders);
    return useStore.subscribe((s, prev) => {
      if (s.orders !== prev.orders) cb(s.orders);
    });
  },

  // Customers
  async listCustomers() { return delay(useStore.getState().customers); },

  // Drivers
  async listDrivers() { return delay(useStore.getState().drivers); },
  async signInDriver(phone) {
    return delay(useStore.getState().signInDriver(phone));
  },
  async signOutDriver() { useStore.getState().signOutDriver(); },
  getCurrentDriver() { return useStore.getState().currentDriver; },
  async toggleDriverOnline(id) { useStore.getState().toggleDriverOnline(id); },
  async updateDriverLocation(id, lat, lng) {
    useStore.getState().updateDriverLocation(id, lat, lng);
  },

  // Reviews
  async listReviews(burgerId) {
    const all = useStore.getState().reviews;
    return delay(burgerId ? all.filter((r) => r.burgerId === burgerId) : all);
  },

  // Settings
  async getSettings() { return delay(useStore.getState().settings); },
  async updateSettings(patch) {
    useStore.getState().updateSettings(patch);
    return useStore.getState().settings;
  },

  // Admin
  getCurrentAdmin() { return useStore.getState().currentAdmin; },
  async setCurrentAdmin(id) { useStore.getState().setCurrentAdmin(id); },
  async listAdmins() { return delay(useStore.getState().admins); },

  // Audit
  async logAudit(entry) { useStore.getState().logAudit(entry as AuditEntry); },
  async listAudit() { return delay(useStore.getState().audit); },
};

// Helper types re-exported
export type { Order, Driver, Customer, Review, AdminUser, AuditEntry, StoreSettings };
