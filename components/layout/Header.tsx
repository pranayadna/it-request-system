"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavActive, navigation } from "./navigation";
import ProfileIcon from "./ProfileIcon";
import { Session } from "next-auth";

interface HeaderProps {
  session: Session;
  onSignOut: () => void | Promise<void>;
}

// Employee pages always use the white header, even for managers / IT admins
const whiteHeaderRoutes = ["/catalog", "/my-requests"];

export default function Header({ session, onSignOut }: HeaderProps) {
  const pathname = usePathname();
  const role = session.user.role;
  const username = session.user.name;
  const isManagerOrITAdmin = role === "MANAGER" || role === "IT_ADMIN";

  const isWhiteHeaderRoute = whiteHeaderRoutes.some((route) =>
    isNavActive(pathname, route),
  );
  const isDarkHeader = isManagerOrITAdmin && !isWhiteHeaderRoute;

  const filteredNavigation = navigation.filter((item) =>
    item.roles.includes(role),
  );

  return (
    // Phones/tablets: 56px bar with logo + avatar; the nav lives in BottomNav.
    // lg and up: logo, nav and avatar on one row.
    <header
      className={`sticky top-0 z-30 flex h-14 items-center gap-x-7 border-b border-[#E3E3DF] px-4 lg:static lg:h-auto lg:p-6 ${isDarkHeader ? "border-b-[#2A2B31] bg-gray-900" : "bg-white"}`}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={`${isDarkHeader ? "bg-white" : "bg-gray-900"} flex size-7.5 items-center justify-center rounded-lg lg:size-8`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isDarkHeader ? "#17181C" : "#FFFFFF"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M12 16v4M8 20h8" />
          </svg>
        </div>

        <span
          className={`text-base font-bold ${isDarkHeader ? "text-white" : "text-gray-900"}`}
        >
          Kit Desk
        </span>

        {isManagerOrITAdmin && (
          <span className="rounded-md bg-gray-800 px-2 py-1 text-[10px] font-medium text-stone-300 lg:text-xs">
            {role === "MANAGER" ? "MANAGER" : "IT ADMIN"}
          </span>
        )}
      </div>

      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-5 text-sm font-medium whitespace-nowrap">
          {filteredNavigation.map((link, index) => {
            const isActive = isNavActive(pathname, link.href);

            return (
              <li key={link.href} className="flex items-center gap-5">
                {isManagerOrITAdmin && index === 2 && (
                  <span
                    aria-hidden="true"
                    className={`h-4.5 w-px ${isDarkHeader ? "bg-[#4A4C52]" : "bg-[#E3E3DF]"}`}
                  />
                )}
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? `underline decoration-2 underline-offset-8 ${isDarkHeader ? "text-white decoration-white" : "text-gray-900 decoration-gray-900"}`
                      : `text-stone-400 ${isDarkHeader ? "hover:text-white" : "hover:text-gray-900"}`
                  }
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <ProfileIcon
          username={username || "User"}
          role={role}
          onSignOut={onSignOut}
        />
      </div>
    </header>
  );
}
