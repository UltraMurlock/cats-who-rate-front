"use client";

import type { Restaurant } from "@/types/api";

import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { CenteredSpinner } from "@/components/centered-spinner";
import { RestaurantForm } from "@/components/restaurant/RestaurantForm";
import { getRestaurant, updateRestaurant } from "@/lib/api/restaurants";
import { showError } from "@/lib/toast";

export default function EditRestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    params
      .then(({ id }) => getRestaurant(Number(id)))
      .then((found) => {
        if (cancelled) {
          return;
        }
        if (!found) {
          setMissing(true);
          return;
        }
        setRestaurant(found);
      })
      .catch((error) => {
        if (!cancelled) {
          showError(error);
          setMissing(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [params]);

  if (missing) {
    return <p className="text-default-500">Ресторан не найден.</p>;
  }

  if (!restaurant) {
    return <CenteredSpinner />;
  }

  return (
    <section>
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="font-bergamasco text-6xl font-light">Правка</h1>
        <Button variant="light" onPress={() => router.push(`/restaurants/${restaurant.id}`)}>
          Назад
        </Button>
      </div>
      <RestaurantForm
        initial={{
          name: restaurant.name,
          address: restaurant.address,
          category_id: restaurant.category_id,
        }}
        submitLabel="Сохранить"
        onSubmit={async (input) => {
          await updateRestaurant(restaurant.id, input);
          router.push(`/restaurants/${restaurant.id}`);
        }}
      />
    </section>
  );
}
