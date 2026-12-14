"use client";

import { useRouter } from "next/navigation";

import { RestaurantForm } from "@/components/restaurant/RestaurantForm";
import { createRestaurant } from "@/lib/api/restaurants";

export default function NewRestaurantPage() {
  const router = useRouter();

  return (
    <section>
      <h1 className="mb-8 font-bergamasco text-6xl font-light">Новый ресторан</h1>
      <RestaurantForm
        submitLabel="Создать"
        onSubmit={async (input) => {
          const restaurant = await createRestaurant(input);
          router.push(`/restaurants/${restaurant.id}`);
        }}
      />
    </section>
  );
}
