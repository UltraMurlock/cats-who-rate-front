import type { Visit, VisitCollection } from "@/types/api";

import { api } from "@/lib/api/client";
import { normalizePagination } from "@/lib/api/pagination";

export async function listVisits(
  restaurantId: number,
  page = 1,
  limit = 20,
): Promise<VisitCollection> {
  const data = await api<VisitCollection>(`/restaurants/${restaurantId}/visits`, {
    query: { page, limit },
  });
  return {
    visits: data.visits ?? [],
    pagination: normalizePagination(data.pagination, page, limit),
  };
}

export function createVisit(restaurantId: number, date: string) {
  return api<Visit>(`/restaurants/${restaurantId}/visits`, { body: { date } });
}

export function deleteVisit(restaurantId: number, visitId: number) {
  return api<void>(`/restaurants/${restaurantId}/visits/${visitId}`, {
    method: "DELETE",
  });
}
