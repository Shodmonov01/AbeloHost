import { apiClient } from "./client";
import type { ProductsResponse } from "./types";

export const productsApi = {
  getProducts: async (limit = 12): Promise<ProductsResponse> => {
    const { data } = await apiClient.get<ProductsResponse>(`/products?limit=${limit}`);
    return data;
  },
};
