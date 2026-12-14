"use client";

import type { PaginationMeta, Restaurant } from "@/types/api";

import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import NextLink from "next/link";
import { useEffect, useState } from "react";

import { CenteredSpinner } from "@/components/centered-spinner";
import { Pager } from "@/components/pager";
import { listAllCategories } from "@/lib/api/categories";
import { listRestaurants } from "@/lib/api/restaurants";
import { showError } from "@/lib/toast";

export function RestaurantList() {
  const [page, setPage] = useState(1);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [categories, setCategories] = useState<Map<number, string>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([listRestaurants(page), listAllCategories()])
      .then(([collection, categoryList]) => {
        if (cancelled) {
          return;
        }
        setRestaurants(collection.restaurants);
        setPagination(collection.pagination);
        setCategories(new Map(categoryList.map((category) => [category.id, category.name])));
      })
      .catch((error) => {
        if (!cancelled) {
          showError(error);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-bergamasco text-7xl font-light leading-none sm:text-[8rem]">
            Стол
          </h1>
          <p className="font-passions text-4xl sm:text-right sm:text-5xl">
            куда сходить и что поставить
          </p>
        </div>
        <Button
          as={NextLink}
          className="bg-linear-to-tr from-rose-300 to-pink-400 tracking-widest"
          href="/restaurants/new"
          radius="full"
        >
          Новый ресторан
        </Button>
      </div>

      {loading ? (
        <CenteredSpinner />
      ) : restaurants.length === 0 ? (
        <p className="text-default-500">Пока нет ресторанов.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} as={NextLink} className="p-2" href={`/restaurants/${restaurant.id}`}>
              <CardHeader className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-default-700">{restaurant.name}</h2>
                <Chip size="sm" variant="flat">
                  {categories.get(restaurant.category_id) ?? "Без категории"}
                </Chip>
              </CardHeader>
              <CardBody className="pt-0 text-default-500">{restaurant.address}</CardBody>
            </Card>
          ))}
        </div>
      )}

      {pagination ? <Pager pagination={pagination} onChange={setPage} /> : null}
    </section>
  );
}
