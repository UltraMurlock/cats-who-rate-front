"use client";

import type { Category } from "@/types/api";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useEffect, useState } from "react";

import { CenteredSpinner } from "@/components/centered-spinner";
import { listAllCategories } from "@/lib/api/categories";
import type { RestaurantInput } from "@/lib/api/restaurants";
import { showError } from "@/lib/toast";

export function RestaurantForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial?: RestaurantInput;
  submitLabel: string;
  onSubmit: (input: RestaurantInput) => Promise<void>;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState(initial?.name ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [categoryId, setCategoryId] = useState(initial?.category_id ? String(initial.category_id) : "");

  useEffect(() => {
    listAllCategories()
      .then(setCategories)
      .catch(showError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <CenteredSpinner />;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!categoryId) {
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        address: address.trim(),
        category_id: Number(categoryId),
      });
    } catch (error) {
      showError(error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="mx-auto flex max-w-xl flex-col gap-4" onSubmit={handleSubmit}>
      <Input isRequired label="Название" value={name} onValueChange={setName} />
      <Input isRequired label="Адрес" value={address} onValueChange={setAddress} />
      <Select
        isRequired
        label="Категория"
        placeholder={categories.length ? "Выбери категорию" : "Сначала создай категорию"}
        selectedKeys={categoryId ? [categoryId] : []}
        onSelectionChange={(keys) => {
          const value = Array.from(keys)[0];
          setCategoryId(value ? String(value) : "");
        }}
      >
        {categories.map((category) => (
          <SelectItem key={String(category.id)} textValue={category.name}>
            {category.name}
          </SelectItem>
        ))}
      </Select>
      <Button
        className="bg-linear-to-tr from-rose-300 to-pink-400 tracking-widest"
        isDisabled={!categories.length}
        isLoading={submitting}
        radius="full"
        type="submit"
      >
        {submitLabel}
      </Button>
    </form>
  );
}
