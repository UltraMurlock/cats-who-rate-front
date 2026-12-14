import type { Comment, CommentCollection } from "@/types/api";

import { api } from "@/lib/api/client";
import { normalizePagination } from "@/lib/api/pagination";

export async function listComments(
  restaurantId: number,
  page = 1,
  limit = 20,
): Promise<CommentCollection> {
  const data = await api<CommentCollection>(`/restaurants/${restaurantId}/comments`, {
    query: { page, limit },
  });
  return {
    comments: data.comments ?? [],
    pagination: normalizePagination(data.pagination, page, limit),
  };
}

export function createComment(restaurantId: number, text: string) {
  return api<Comment>(`/restaurants/${restaurantId}/comments`, { body: { text } });
}

export function updateComment(restaurantId: number, commentId: number, text: string) {
  return api<Comment>(`/restaurants/${restaurantId}/comments/${commentId}`, {
    method: "PATCH",
    body: { text },
  });
}

export function deleteComment(restaurantId: number, commentId: number) {
  return api<void>(`/restaurants/${restaurantId}/comments/${commentId}`, {
    method: "DELETE",
  });
}
