"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/app/generated/prisma/enums";
import { isNavActive, navigation } from "./navigation";

// Phone/tablet tab bar. From lg up the header nav takes over.
export default function BottomNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const items = navigation.filter((item) => item.roles.includes(role));

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E3DF] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul
        className="grid h-17"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map(({ href, mobileName, icon: Icon }) => {
          const active = isNavActive(pathname, href);
          return (
            <li key={href} className="flex">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-1 flex-col items-center justify-center gap-1 text-center text-[11px] leading-tight ${
                  active ? "font-semibold text-[#2B4BB9]" : "text-[#4A4C52]"
                }`}
              >
                <Icon className="size-5.5" strokeWidth={2} aria-hidden="true" />
                {mobileName}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
