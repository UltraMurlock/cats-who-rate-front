"use client";

import type { Comment, PaginationMeta } from "@/types/api";

import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Textarea } from "@heroui/input";
import { useCallback, useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { Pager } from "@/components/pager";
import { createComment, deleteComment, listComments, updateComment } from "@/lib/api/comments";
import { formatDateTime } from "@/lib/format";
import { showError } from "@/lib/toast";

export function CommentSection({ restaurantId }: { restaurantId: number }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    return listComments(restaurantId, page)
      .then((collection) => {
        setComments(collection.comments);
        setPagination(collection.pagination);
      })
      .catch(showError);
  }, [page, restaurantId]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Комментарии</h2>
      <form
        className="flex flex-col gap-3"
        onSubmit={async (event) => {
          event.preventDefault();
          const next = text.trim();
          if (!next) {
            return;
          }
          setSubmitting(true);
          try {
            await createComment(restaurantId, next);
            setText("");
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
        <Textarea
          label="Новый комментарий"
          minRows={2}
          value={text}
          onValueChange={setText}
        />
        <Button
          className="self-start bg-linear-to-tr from-rose-300 to-pink-400"
          isLoading={submitting}
          type="submit"
        >
          Добавить
        </Button>
      </form>
      {comments.length === 0 ? (
        <p className="text-sm text-default-500">Комментариев ещё нет.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => {
            const mine = user?.id === comment.user_id;
            const editing = editingId === comment.id;
            return (
              <li key={comment.id} className="rounded-xl border border-default-200 p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-default-500">
                  <span>{mine ? "Вы" : `Пользователь ${comment.user_id}`}</span>
                  <span>{formatDateTime(comment.created_at)}</span>
                  {comment.is_edited ? (
                    <Chip size="sm" variant="flat">
                      изменено
                    </Chip>
                  ) : null}
                </div>
                {editing ? (
                  <form
                    className="flex flex-col gap-2"
                    onSubmit={async (event) => {
                      event.preventDefault();
                      const next = editingText.trim();
                      if (!next) {
                        return;
                      }
                      try {
                        await updateComment(restaurantId, comment.id, next);
                        setEditingId(null);
                        await load();
                      } catch (error) {
                        showError(error);
                      }
                    }}
                  >
                    <Textarea minRows={2} value={editingText} onValueChange={setEditingText} />
                    <div className="flex gap-2">
                      <Button size="sm" type="submit">
                        Сохранить
                      </Button>
                      <Button size="sm" variant="light" onPress={() => setEditingId(null)}>
                        Отмена
                      </Button>
                    </div>
                  </form>
                ) : (
                  <p className="whitespace-pre-wrap">{comment.text}</p>
                )}
                {mine && !editing ? (
                  <div className="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      variant="light"
                      onPress={() => {
                        setEditingId(comment.id);
                        setEditingText(comment.text);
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
                          await deleteComment(restaurantId, comment.id);
                          await load();
                        } catch (error) {
                          showError(error);
                        }
                      }}
                    >
                      Удалить
                    </Button>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
      {pagination ? <Pager pagination={pagination} onChange={setPage} /> : null}
    </section>
  );
}
