"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";
import ProfileIcon from "./ProfileIcon";
import { Session } from "next-auth";

// const employeeMenus = [
//   {name: 'Catalog', href: '/catalog'},
//   {name: 'My Request', href: '/my-request'},
// ]

interface HeaderProps {
  session: Session;
  onSignOut: () => void | Promise<void>;
}

export default function Header({ session, onSignOut }: HeaderProps) {
  // console.log("session:", session);

  const pathname = usePathname();
  const role = session.user.role;
  const username = session.user.name;
  const isManagerOrITAdmin = role === "MANAGER" || role === "IT_ADMIN";

  // Employee pages always use the white header, even for managers / IT admins
  const whiteHeaderRoutes = ["/catalog", "/my-requests"];
  const isWhiteHeaderRoute = whiteHeaderRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isDarkHeader = isManagerOrITAdmin && !isWhiteHeaderRoute;

  const filteredNavigation = navigation.filter((item) =>
    item.roles.includes(role),
  );

  // const menuSeparator = navigation.map((item) =>
  //   item.roles.filter((role) => role === "MANAGER" || role === "IT_ADMIN"),
  // );

  // console.log("menuSeparator:", filteredNavigation);

  // const isManager = activeRole ? managerMenus : employeeMenus;

  return (
    <header
      className={`flex justify-between p-6 flex-wrap ${isDarkHeader ? "bg-gray-900" : "bg-white"} border-b-2 border-b-stone-200`}
    >
      <div className="flex items-center gap-7">
        <div className="flex items-center gap-2.5">
          <div
            className={`${isDarkHeader ? "bg-white" : "bg-gray-900"} w-8 h-8 flex justify-center items-center rounded-lg`}
          >
            <svg
              height="18"
              width="18"
              viewBox="39.4 23 18 18"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g
                fill="none"
                stroke={`${isDarkHeader ? "#000" : "#FFF"}`}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                transform="matrix(.75 0 0 .75 39.4 23)"
              >
                <rect height="12" width="18" rx="2" x="3" y="4" />
                <path d="M8 20h8m-4-4v4" />
              </g>
            </svg>
          </div>

          <h1
            className={`font-bold text-base ${isDarkHeader ? "text-white" : "text-gray-900"}`}
          >
            Kit Desk
          </h1>

          {role === "MANAGER" && (
            <div className="bg-gray-800 text-stone-300 px-2 py-1 font-medium text-xs rounded-md">
              MANAGER
            </div>
          )}
          {role === "IT_ADMIN" && (
            <div className="bg-gray-800 text-stone-300 px-2 py-1 font-medium text-xs rounded-md">
              IT ADMIN
            </div>
          )}
        </div>

        <nav>
          <ul className="flex gap-5 text-sm font-medium">
            {filteredNavigation.map((link, index) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href}>
                  <div>
                    {(role === "IT_ADMIN" || role === "MANAGER") &&
                      index === 2 && (
                        <span className="text-[#4A4C52] mr-5">|</span>
                      )}
                    <Link
                      href={link.href}
                      className={
                        isActive
                          ? `underline decoration-2 underline-offset-8 ${isDarkHeader ? "decoration-white text-white" : "decoration-gray-900 text-gray-900"}`
                          : `text-stone-400 ${isDarkHeader ? "hover:text-white" : "hover:text-gray-900"}`
                      }
                    >
                      {link.name}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
          {/* <li className="">
              Catalog
            </li> */}
          {/* <li className="text-gray-600">My Request</li> */}
          {/* <Link
            href={`/catalog`}
            className="underline decoration-gray-900 decoration-2 underline-offset-8 text-gray-900"
          >
            Catalog
          </Link>
          <Link
            href={`/my-request`}
            className="underline decoration-gray-900 decoration-2 underline-offset-8 text-gray-900"
          >
            My Request
          </Link>
          {managerMenu && (
            <>
              <p className="text-[#4A4C52]">|</p>
              <Link
                href={`/dashboard/manager`}
                //   className="text-blue-600 hover:underline"
                className="text-stone-400"
              >
                Approvals
              </Link>
            </>
          )}
          {ITAdminMenu && (
            <>
              <p className="text-[#4A4C52]">|</p>
              <Link
                href={`/dashboard/it-admin`}
                //   className="text-blue-600 hover:underline"
                className="text-stone-400"
              >
                Fulfillment queue
              </Link>
              <Link
                href={`/dashboard/it-admin/inventory`}
                //   className="text-blue-600 hover:underline"
                className="text-stone-400"
              >
                Inventory
              </Link>
            </>
          )} */}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* <a className="font-medium text-sm text-blue-600 underline">
            Switch to admin view
          </a>
        <h2>{session?.user.name}</h2>
        <div className="bg-blue-100 w-9 h-9 rounded-full text-blue-900 font-semibold flex justify-center items-center text-sm">
          AR
        </div> */}

        {/* <Avatar >
          <AvatarFallback className="text-[#22367E] bg-[#DCE5FB]">AR</AvatarFallback>
        </Avatar> */}

        <ProfileIcon
          username={username || "User"}
          role={role}
          onSignOut={onSignOut}
        />
      </div>
    </header>
  );
}
