"use client";

import { Pagination } from "@heroui/pagination";

import type { PaginationMeta } from "@/types/api";

export function Pager({
  pagination,
  onChange,
}: {
  pagination: PaginationMeta;
  onChange: (page: number) => void;
}) {
  if (pagination.total_pages <= 1) {
    return null;
  }

  return (
    <div className="mt-6 flex justify-center">
      <Pagination
        page={pagination.page}
        total={pagination.total_pages}
        onChange={onChange}
      />
    </div>
  );
}
