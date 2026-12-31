"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type NavMenuProps = { navItems: NavItem[] };

export function MobileNavMenu({ navItems }: NavMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMenu = () => setOpen(false);
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-[#F3EEE4] lg:hidden"
      >
        <Menu size={22} aria-hidden />
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 bg-background text-foreground"
      >
        <SheetHeader className="flex-row items-center justify-between border-b border-[#E2DACD] py-3 pr-3 pl-6">
          <SheetTitle className="font-cormorantGaramond text-3xl">Menu</SheetTitle>
          <SheetClose
            aria-label="Close navigation menu"
            className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-[#F3EEE4]"
          >
            <X size={20} aria-hidden />
          </SheetClose>
        </SheetHeader>
        <nav aria-label="Main navigation" className="overflow-y-auto px-6 py-2">
          <ul className="divide-y divide-[#E2DACD]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-base font-medium hover:underline"
                >
                  {item.label}
                  <ChevronRight size={16} className="text-[#6B625A]" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

const NavMenu = ({ navItems }: NavMenuProps) => {
  const pathName = usePathname();

  return (
    <div className="hidden lg:block">
      <nav aria-label="Main navigation">
        <ul className="flex-center gap-8 text-sm font-inter">
          {navItems.map((item) => (
            <li
              key={item.href}
              className={pathName === item.href ? "font-semibold" : "font-normal"}
            >
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default NavMenu;
