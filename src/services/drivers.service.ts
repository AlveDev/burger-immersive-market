import { dataAdapter } from "@/config/data-source";

export const driversService = {
  list: () => dataAdapter.listDrivers(),
  signIn: (phone: string) => dataAdapter.signInDriver(phone),
  signOut: () => dataAdapter.signOutDriver(),
  current: () => dataAdapter.getCurrentDriver(),
  toggleOnline: (id: string) => dataAdapter.toggleDriverOnline(id),
  updateLocation: (id: string, lat: number, lng: number) =>
    dataAdapter.updateDriverLocation(id, lat, lng),
};
