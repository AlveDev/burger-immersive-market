// ============================================================
// FIREBASE ADAPTER — STUB pronto para a migração.
// ============================================================
// Como ativar (4 passos):
//
// 1. bun add firebase
// 2. Crie src/data/firebase.ts:
//      import { initializeApp } from "firebase/app";
//      import { getAuth } from "firebase/auth";
//      import { getFirestore } from "firebase/firestore";
//      export const app = initializeApp({ /* config */ });
//      export const auth = getAuth(app);
//      export const db = getFirestore(app);
//
// 3. Implemente os TODOs abaixo (são chamadas Firestore/Auth padrão).
// 4. No .env: VITE_DATA_SOURCE=firebase  (default = mock)
//
// Coleções recomendadas:
//   burgers, orders, customers, drivers, reviews,
//   settings (doc único "main"), admins, audit
//
// Importante: a interface DataAdapter foi desenhada para
// espelhar a API do Firestore (getDoc, getDocs, onSnapshot, addDoc, updateDoc).
// ============================================================

import type {
  AdminUser, AuditEntry, Burger, Customer, DataAdapter, Driver,
  Order, OrderStatus, Review, StoreSettings, Unsubscribe,
} from "@/data/types";

const notImpl = (name: string) => {
  throw new Error(
    `[firebaseAdapter] ${name} ainda não implementado. ` +
    `Veja src/data/adapters/firebase.adapter.ts e MIGRATION.md`
  );
};

export const firebaseAdapter: DataAdapter = {
  // ─── AUTH ──────────────────────────────────────────────
  async signIn(_phone: string): Promise<Customer | null> {
    // TODO: signInWithPhoneNumber + recuperar doc em /customers/{uid}
    notImpl("signIn"); return null;
  },
  async signUp(_data) {
    // TODO: createUserWithEmailAndPassword OU signInWithPhoneNumber
    // depois setDoc(doc(db, "customers", uid), data)
    notImpl("signUp"); return {} as Customer;
  },
  async signOut() {
    // TODO: signOut(auth)
    notImpl("signOut");
  },
  getCurrentUser() {
    // TODO: auth.currentUser → mapear para Customer (cache)
    return null;
  },

  // ─── MENU ──────────────────────────────────────────────
  async listBurgers(): Promise<Burger[]> {
    // TODO: getDocs(collection(db, "burgers")) → mapear docs
    notImpl("listBurgers"); return [];
  },
  async getBurger(_id) {
    // TODO: getDoc(doc(db, "burgers", id))
    notImpl("getBurger"); return null;
  },

  // ─── ORDERS ────────────────────────────────────────────
  async listOrders() {
    // TODO: getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc")))
    notImpl("listOrders"); return [];
  },
  async getOrder(_id) {
    // TODO: getDoc(doc(db, "orders", id))
    notImpl("getOrder"); return null;
  },
  async placeOrder(_input) {
    // TODO: addDoc(collection(db, "orders"), { ...input, status: "Recebido", createdAt: serverTimestamp() })
    notImpl("placeOrder"); return {} as Order;
  },
  async updateOrderStatus(_id, _status: OrderStatus, _driverId?: string) {
    // TODO: updateDoc(doc(db, "orders", id), { status, driverId })
    notImpl("updateOrderStatus");
  },
  async markOrderPaid(_id) {
    // TODO: updateDoc(doc(db, "orders", id), { paymentStatus: "paid" })
    notImpl("markOrderPaid");
  },
  async rateOrder(_id, _rating) {
    // TODO: updateDoc(doc(db, "orders", id), { rating })
    notImpl("rateOrder");
  },
  subscribeOrders(_cb): Unsubscribe {
    // TODO: onSnapshot(query(collection(db, "orders"), orderBy("createdAt", "desc")), (snap) => cb(snap.docs.map(d => d.data())))
    notImpl("subscribeOrders"); return () => {};
  },

  // ─── CUSTOMERS ─────────────────────────────────────────
  async listCustomers() {
    // TODO: getDocs(collection(db, "customers"))
    notImpl("listCustomers"); return [];
  },

  // ─── DRIVERS ───────────────────────────────────────────
  async listDrivers() {
    // TODO: getDocs(collection(db, "drivers"))
    notImpl("listDrivers"); return [];
  },
  async signInDriver(_phone): Promise<Driver | null> {
    // TODO: query(collection(db, "drivers"), where("phone", "==", phone)) + setar cache
    notImpl("signInDriver"); return null;
  },
  async signOutDriver() { notImpl("signOutDriver"); },
  getCurrentDriver() { return null; },
  async toggleDriverOnline(_id) {
    // TODO: updateDoc(doc(db, "drivers", id), { online: !current })
    notImpl("toggleDriverOnline");
  },
  async updateDriverLocation(_id, _lat, _lng) {
    // TODO: updateDoc(doc(db, "drivers", id), { lat, lng, updatedAt: serverTimestamp() })
    notImpl("updateDriverLocation");
  },

  // ─── REVIEWS ───────────────────────────────────────────
  async listReviews(_burgerId): Promise<Review[]> {
    // TODO: getDocs(query(collection(db, "reviews"), where("burgerId", "==", burgerId)))
    notImpl("listReviews"); return [];
  },

  // ─── SETTINGS ──────────────────────────────────────────
  async getSettings(): Promise<StoreSettings> {
    // TODO: getDoc(doc(db, "settings", "main"))
    notImpl("getSettings"); return {} as StoreSettings;
  },
  async updateSettings(_patch) {
    // TODO: updateDoc(doc(db, "settings", "main"), patch)
    notImpl("updateSettings"); return {} as StoreSettings;
  },

  // ─── ADMIN / RBAC ──────────────────────────────────────
  getCurrentAdmin(): AdminUser | null { return null; },
  async setCurrentAdmin(_id) { notImpl("setCurrentAdmin"); },
  async listAdmins() {
    // TODO: getDocs(collection(db, "admins"))
    notImpl("listAdmins"); return [];
  },

  // ─── AUDIT ─────────────────────────────────────────────
  async logAudit(_entry) {
    // TODO: addDoc(collection(db, "audit"), { ...entry, at: serverTimestamp() })
    notImpl("logAudit");
  },
  async listAudit(): Promise<AuditEntry[]> {
    // TODO: getDocs(query(collection(db, "audit"), orderBy("at", "desc"), limit(200)))
    notImpl("listAudit"); return [];
  },
};
