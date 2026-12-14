"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { Navbar } from "@/components/navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <main className="container mx-auto max-w-7xl flex-grow px-6 pb-16 pt-10">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
