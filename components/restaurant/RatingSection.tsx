"use client";

import type { Rating } from "@/types/api";

import { Button } from "@heroui/button";
import { useCallback, useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { SCORE_MAX, SCORE_MIN } from "@/config/score";
import { createRating, deleteRating, listRatings } from "@/lib/api/ratings";
import { formatDateTime } from "@/lib/format";
import { showError } from "@/lib/toast";

export function RatingSection({ restaurantId }: { restaurantId: number }) {
  const { user } = useAuth();
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [score, setScore] = useState(SCORE_MAX);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    return listRatings(restaurantId).then(setRatings).catch(showError);
  }, [restaurantId]);

  useEffect(() => {
    void load();
  }, [load]);

  const average =
    ratings.length > 0
      ? (ratings.reduce((sum, rating) => sum + rating.score, 0) / ratings.length).toFixed(1)
      : null;

  const scores = Array.from({ length: SCORE_MAX - SCORE_MIN + 1 }, (_, index) => SCORE_MIN + index);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold">Оценки</h2>
        <p className="text-default-500">
          {average ? `Средний ${average} из ${ratings.length}` : "Пока нет оценок"}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {scores.map((value) => (
          <Button
            key={value}
            size="sm"
            variant={score === value ? "solid" : "flat"}
            onPress={() => setScore(value)}
          >
            {value}
          </Button>
        ))}
        <Button
          className="bg-linear-to-tr from-rose-300 to-pink-400"
          isLoading={submitting}
          size="sm"
          onPress={async () => {
            setSubmitting(true);
            try {
              await createRating(restaurantId, score);
              await load();
            } catch (error) {
              showError(error);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          Поставить
        </Button>
      </div>
      <ul className="flex flex-col gap-2">
        {ratings.map((rating) => (
          <li key={rating.id} className="flex items-center justify-between gap-3 text-sm">
            <span>
              {rating.score} · {user?.id === rating.user_id ? "Вы" : `Пользователь ${rating.user_id}`} ·{" "}
              {formatDateTime(rating.created_at)}
            </span>
            {user?.id === rating.user_id ? (
              <Button
                color="danger"
                size="sm"
                variant="light"
                onPress={async () => {
                  try {
                    await deleteRating(restaurantId, rating.id);
                    await load();
                  } catch (error) {
                    showError(error);
                  }
                }}
              >
                Удалить
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
