"use client";

import type { Category, PaginationMeta } from "@/types/api";

import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { useCallback, useEffect, useState } from "react";

import { CenteredSpinner } from "@/components/centered-spinner";
import { Pager } from "@/components/pager";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "@/lib/api/categories";
import { showError } from "@/lib/toast";

export default function CategoriesPage() {
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    return listCategories(page)
      .then((collection) => {
        setCategories(collection.categories);
        setPagination(collection.pagination);
      })
      .catch(showError)
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="font-bergamasco text-6xl font-light">Категории</h1>
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={async (event) => {
          event.preventDefault();
          const next = name.trim();
          if (!next) {
            return;
          }
          setSubmitting(true);
          try {
            await createCategory(next);
            setName("");
            if (page !== 1) {
              setPage(1);
            } else {
              await load();
            }
          } catch (error) {
            showError(error);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        <Input className="flex-1" label="Новая категория" value={name} onValueChange={setName} />
        <Button
          className="bg-linear-to-tr from-rose-300 to-pink-400 tracking-widest"
          isLoading={submitting}
          type="submit"
        >
          Добавить
        </Button>
      </form>
      {loading ? (
        <CenteredSpinner />
      ) : categories.length === 0 ? (
        <p className="text-default-500">Категорий пока нет.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {categories.map((category) => (
            <Card key={category.id}>
              <CardBody className="gap-3">
                {editingId === category.id ? (
                  <form
                    className="flex flex-col gap-3 sm:flex-row sm:items-end"
                    onSubmit={async (event) => {
                      event.preventDefault();
                      const next = editingName.trim();
                      if (!next) {
                        return;
                      }
                      try {
                        await updateCategory(category.id, next);
                        setEditingId(null);
                        await load();
                      } catch (error) {
                        showError(error);
                      }
                    }}
                  >
                    <Input
                      className="flex-1"
                      label="Название"
                      value={editingName}
                      onValueChange={setEditingName}
                    />
                    <Button type="submit">Сохранить</Button>
                    <Button variant="light" onPress={() => setEditingId(null)}>
                      Отмена
                    </Button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-lg">{category.name}</span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="light"
                        onPress={() => {
                          setEditingId(category.id);
                          setEditingName(category.name);
                        }}
                      >
                        Править
                      </Button>
                      <Button
                        color="danger"
                        size="sm"
                        variant="light"
                        onPress={async () => {
                          try {
                            await deleteCategory(category.id);
                            await load();
                          } catch (error) {
                            showError(error);
                          }
                        }}
                      >
                        Удалить
                      </Button>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      )}
      {pagination ? <Pager pagination={pagination} onChange={setPage} /> : null}
    </section>
  );
}
