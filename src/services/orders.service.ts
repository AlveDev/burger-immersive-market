import { dataAdapter } from "@/config/data-source";
import type { Order, OrderStatus } from "@/data/types";

export const ordersService = {
  list: () => dataAdapter.listOrders(),
  get: (id: string) => dataAdapter.getOrder(id),
  place: (input: Parameters<typeof dataAdapter.placeOrder>[0]) =>
    dataAdapter.placeOrder(input),
  setStatus: (id: string, status: OrderStatus, driverId?: string) =>
    dataAdapter.updateOrderStatus(id, status, driverId),
  markPaid: (id: string) => dataAdapter.markOrderPaid(id),
  rate: (id: string, rating: number) => dataAdapter.rateOrder(id, rating),
  subscribe: (cb: (o: Order[]) => void) => dataAdapter.subscribeOrders(cb),
};
