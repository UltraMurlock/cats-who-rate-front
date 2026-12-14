import { FolderHeart, UtensilsCrossed } from "lucide-react";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Стол",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8080",
  navItems: [
    {
      label: "Рестораны",
      href: "/",
      icon: UtensilsCrossed,
    },
    {
      label: "Категории",
      href: "/categories",
      icon: FolderHeart,
    },
  ],
};
