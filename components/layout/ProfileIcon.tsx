"use client";

import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { LogOutIcon } from "lucide-react";

interface ProfileIconProps {
  username: string;
  role: "EMPLOYEE" | "MANAGER" | "IT_ADMIN";
  onSignOut: () => void | Promise<void>;
}

export default function ProfileIcon({
  username,
  role,
  onSignOut,
}: ProfileIconProps) {
  const initials = username
    .split(" ")
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarFallback className="text-[#22367E] bg-[#DCE5FB]">
                {initials}
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent className="w-55" align="end">
        <div className="p-2.5">
          <p className="font-semibold text-sm">{username}</p>
          <p className="text-xs">{role}</p>
        </div>
        {/* <DropdownMenuGroup>
          <DropdownMenuItem>
            <BadgeCheckIcon />
            Account
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCardIcon />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BellIcon />
            Notifications
          </DropdownMenuItem>
        </DropdownMenuGroup> */}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onSignOut()}>
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
