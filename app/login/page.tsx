"use client";

import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { ApiError } from "@/lib/api/client";
import { showError } from "@/lib/toast";

export default function LoginPage() {
  const { login, user, ready } = useAuth();
  const router = useRouter();
  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ready && user) {
      router.replace("/");
    }
  }, [ready, router, user]);

  if (!ready || user) {
    return null;
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(loginName.trim(), password);
    } catch (error) {
      if (error instanceof ApiError && (error.status === 400 || error.status === 401)) {
        showError(new ApiError(error.status, "Неверный логин или пароль"));
      } else {
        showError(error);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <Card className="w-full max-w-md">
        <CardBody className="gap-6 p-8">
          <div>
            <h1 className="font-bergamasco text-6xl font-light leading-none">Стол</h1>
            <p className="mt-2 font-passions text-3xl">войди, чтобы ставить оценки</p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={onSubmit}>
            <Input
              isRequired
              label="Логин"
              value={loginName}
              onValueChange={setLoginName}
            />
            <Input
              isRequired
              label="Пароль"
              type="password"
              value={password}
              onValueChange={setPassword}
            />
            <Button
              className="bg-linear-to-tr from-rose-300 to-pink-400 tracking-widest"
              isLoading={submitting}
              radius="full"
              type="submit"
            >
              Войти
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
