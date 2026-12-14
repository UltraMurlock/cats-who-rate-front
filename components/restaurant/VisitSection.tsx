"use client";

import type { PaginationMeta, Visit } from "@/types/api";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useCallback, useEffect, useState } from "react";

import { Pager } from "@/components/pager";
import { createVisit, deleteVisit, listVisits } from "@/lib/api/visits";
import { formatDay, toVisitTimestamp } from "@/lib/format";
import { showError } from "@/lib/toast";

function todayDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function VisitSection({ restaurantId }: { restaurantId: number }) {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [date, setDate] = useState(todayDate);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    return listVisits(restaurantId, page)
      .then((collection) => {
        setVisits(collection.visits);
        setPagination(collection.pagination);
      })
      .catch(showError);
  }, [page, restaurantId]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Посещения</h2>
      <div className="flex flex-wrap items-end gap-3">
        <Input
          className="max-w-xs"
          label="Дата"
          type="date"
          value={date}
          onValueChange={setDate}
        />
        <Button
          className="bg-linear-to-tr from-rose-300 to-pink-400"
          isDisabled={!date}
          isLoading={submitting}
          onPress={async () => {
            if (!date) {
              return;
            }
            setSubmitting(true);
            try {
              await createVisit(restaurantId, toVisitTimestamp(date));
              setPage(1);
              await load();
            } catch (error) {
              showError(error);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          Добавить
        </Button>
      </div>
      {visits.length === 0 ? (
        <p className="text-sm text-default-500">Посещений ещё нет.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visits.map((visit) => (
            <li key={visit.id} className="flex items-center justify-between gap-3 text-sm">
              <span>{formatDay(visit.date)}</span>
              <Button
                color="danger"
                size="sm"
                variant="light"
                onPress={async () => {
                  try {
                    await deleteVisit(restaurantId, visit.id);
                    await load();
                  } catch (error) {
                    showError(error);
                  }
                }}
              >
                Удалить
              </Button>
            </li>
          ))}
        </ul>
      )}
      {pagination ? <Pager pagination={pagination} onChange={setPage} /> : null}
    </section>
  );
}
