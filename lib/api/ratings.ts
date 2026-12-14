import type { Rating, RatingCollection } from "@/types/api";

import { api } from "@/lib/api/client";

export async function listRatings(restaurantId: number): Promise<Rating[]> {
  const data = await api<RatingCollection>(`/restaurants/${restaurantId}/ratings`);
  return data.ratings ?? [];
}

export function createRating(restaurantId: number, score: number) {
  return api<Rating>(`/restaurants/${restaurantId}/ratings`, { body: { score } });
}

export function deleteRating(restaurantId: number, ratingId: number) {
  return api<void>(`/restaurants/${restaurantId}/ratings/${ratingId}`, {
    method: "DELETE",
  });
}
