import type { Restaurant, RestaurantCollection } from "@/types/api";

import { api } from "@/lib/api/client";
import { normalizePagination } from "@/lib/api/pagination";

export type RestaurantInput = {
  name: string;
  address: string;
  category_id: number;
};

export async function listRestaurants(page = 1, limit = 20): Promise<RestaurantCollection> {
  const data = await api<RestaurantCollection>("/restaurants", {
    query: { page, limit },
  });
  return {
    restaurants: data.restaurants ?? [],
    pagination: normalizePagination(data.pagination, page, limit),
  };
}

export async function getRestaurant(restaurantId: number): Promise<Restaurant | null> {
  let page = 1;

  while (page <= 50) {
    const data = await listRestaurants(page, 100);
    const found = data.restaurants.find((restaurant) => restaurant.id === restaurantId);
    if (found) {
      return found;
    }
    if (!data.pagination.has_next) {
      return null;
    }
    page += 1;
  }

  return null;
}

export function createRestaurant(input: RestaurantInput) {
  return api<Restaurant>("/restaurants", { body: input });
}

export function updateRestaurant(restaurantId: number, input: Partial<RestaurantInput>) {
  return api<Restaurant>(`/restaurants/${restaurantId}`, {
    method: "PATCH",
    body: input,
  });
}

export function deleteRestaurant(restaurantId: number) {
  return api<void>(`/restaurants/${restaurantId}`, { method: "DELETE" });
}
