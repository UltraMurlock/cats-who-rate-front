import type { PaginationMeta } from "@/types/api";

export function normalizePagination(
  meta: Partial<PaginationMeta> | undefined,
  page: number,
  limit: number,
): PaginationMeta {
  return {
    has_next: Boolean(meta?.has_next),
    limit: meta?.limit ?? limit,
    page: meta?.page ?? page,
    total_count: meta?.total_count ?? 0,
    total_pages: meta?.total_pages ?? 0,
  };
}
