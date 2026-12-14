import { addToast } from "@heroui/toast";

import { ApiError } from "@/lib/api/client";

export function showError(error: unknown) {
  const description =
    error instanceof ApiError
      ? error.message
      : error instanceof Error
        ? error.message
        : "Что-то пошло не так";

  addToast({
    title: "Ошибка",
    description,
    color: "danger",
  });
}
