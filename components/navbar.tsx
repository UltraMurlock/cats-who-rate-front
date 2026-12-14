"use client";

import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { LogOut, UtensilsCrossed } from "lucide-react";

import { useAuth } from "@/components/auth/AuthProvider";
import { Sidebar } from "@/components/sidebar";
import { ThemeSwitch } from "@/components/theme-switch";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const { user, logout } = useAuth();
  const name = user?.display_name || user?.login;

  return (
    <HeroUINavbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <Sidebar />
        <NavbarBrand className="max-w-fit gap-3">
          <NextLink className="flex items-center gap-2" href="/">
            <UtensilsCrossed />
            <span className="font-bergamasco text-3xl font-light tracking-wide">
              {siteConfig.name}
            </span>
          </NextLink>
        </NavbarBrand>
        <ul className="ml-2 hidden justify-start gap-7 lg:flex">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "text-sm tracking-widest",
                )}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden sm:flex">
          <ThemeSwitch />
        </NavbarItem>
        {name ? (
          <NavbarItem className="hidden text-sm text-default-500 sm:flex">{name}</NavbarItem>
        ) : null}
        <NavbarItem>
          <Button isIconOnly aria-label="Выйти" variant="light" onPress={logout}>
            <LogOut className="h-4 w-4" />
          </Button>
        </NavbarItem>
      </NavbarContent>
    </HeroUINavbar>
  );
}
