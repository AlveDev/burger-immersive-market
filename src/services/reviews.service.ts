import { dataAdapter } from "@/config/data-source";

export const reviewsService = {
  list: (burgerId?: string) => dataAdapter.listReviews(burgerId),
};
