"use client";

import type { Restaurant } from "@/types/api";

import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { CenteredSpinner } from "@/components/centered-spinner";
import { CommentSection } from "@/components/restaurant/CommentSection";
import { RatingSection } from "@/components/restaurant/RatingSection";
import { VisitSection } from "@/components/restaurant/VisitSection";
import { listAllCategories } from "@/lib/api/categories";
import { deleteRestaurant, getRestaurant } from "@/lib/api/restaurants";
import { showError } from "@/lib/toast";

export function RestaurantDetail({ restaurantId }: { restaurantId: number }) {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [categoryName, setCategoryName] = useState("Без категории");
  const [missing, setMissing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getRestaurant(restaurantId), listAllCategories()])
      .then(([found, categories]) => {
        if (cancelled) {
          return;
        }
        if (!found) {
          setMissing(true);
          return;
        }
        setRestaurant(found);
        setCategoryName(
          categories.find((category) => category.id === found.category_id)?.name ??
            "Без категории",
        );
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
  }, [restaurantId]);

  if (missing) {
    return <p className="text-default-500">Ресторан не найден.</p>;
  }

  if (!restaurant) {
    return <CenteredSpinner />;
  }

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardBody className="gap-4 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-bergamasco text-6xl font-light leading-none">{restaurant.name}</h1>
              <p className="mt-3 text-default-500">{restaurant.address}</p>
            </div>
            <Chip variant="flat">{categoryName}</Chip>
          </div>
          <div className="flex gap-2">
            <Button as={NextLink} href={`/restaurants/${restaurant.id}/edit`} variant="flat">
              Править
            </Button>
            <Button
              color="danger"
              isLoading={deleting}
              variant="light"
              onPress={async () => {
                setDeleting(true);
                try {
                  await deleteRestaurant(restaurant.id);
                  router.push("/");
                } catch (error) {
                  showError(error);
                  setDeleting(false);
                }
              }}
            >
              Удалить
            </Button>
          </div>
        </CardBody>
      </Card>
      <RatingSection restaurantId={restaurant.id} />
      <VisitSection restaurantId={restaurant.id} />
      <CommentSection restaurantId={restaurant.id} />
    </div>
  );
}
