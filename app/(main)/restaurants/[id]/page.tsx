"use client";

import { use } from "react";

import { RestaurantDetail } from "@/components/restaurant/RestaurantDetail";

export default function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const restaurantId = Number(id);

  if (!Number.isInteger(restaurantId)) {
    return <p className="text-default-500">Ресторан не найден.</p>;
  }

  return <RestaurantDetail restaurantId={restaurantId} />;
}
