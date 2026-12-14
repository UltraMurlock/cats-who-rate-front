"use client";

import { Button } from "@heroui/button";
import { Drawer, DrawerBody, DrawerContent, DrawerHeader } from "@heroui/drawer";
import { useDisclosure } from "@heroui/modal";
import NextLink from "next/link";
import { Menu } from "lucide-react";

import { siteConfig } from "@/config/site";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  return (
    <>
      <Button isIconOnly aria-label="Меню" onPress={onOpen}>
        <Menu />
      </Button>
      <Drawer isOpen={isOpen} placement="left" onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader className="flex flex-col gap-1">{siteConfig.name}</DrawerHeader>
          <DrawerBody>
            <ul className="ml-2 flex flex-col gap-2">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <NextLink
                    className="flex items-center p-4 tracking-widest"
                    href={item.href}
                    onClick={onClose}
                  >
                    <item.icon className="mr-3" />
                    <span>{item.label}</span>
                  </NextLink>
                </li>
              ))}
            </ul>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}
