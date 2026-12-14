import type { Category, CategoryCollection } from "@/types/api";

import { api } from "@/lib/api/client";
import { normalizePagination } from "@/lib/api/pagination";

export async function listCategories(page = 1, limit = 20): Promise<CategoryCollection> {
  const data = await api<CategoryCollection>("/categories", {
    query: { page, limit },
  });
  return {
    categories: data.categories ?? [],
    pagination: normalizePagination(data.pagination, page, limit),
  };
}

export async function listAllCategories(): Promise<Category[]> {
  const categories: Category[] = [];
  let page = 1;

  while (page <= 50) {
    const data = await listCategories(page, 100);
    categories.push(...data.categories);
    if (!data.pagination.has_next) {
      break;
    }
    page += 1;
  }

  return categories;
}

export function createCategory(name: string) {
  return api<Category>("/categories", { body: { name } });
}

export function updateCategory(categoryId: number, name: string) {
  return api<Category>(`/categories/${categoryId}`, {
    method: "PATCH",
    body: { name },
  });
}

export function deleteCategory(categoryId: number) {
  return api<void>(`/categories/${categoryId}`, { method: "DELETE" });
}
