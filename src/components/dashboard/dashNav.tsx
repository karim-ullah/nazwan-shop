'use client'
import { ChevronLeft, LogOut, Settings, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "../ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { boolean } from "zod";

const DashNav = () => {
  const pathName = usePathname()
  const lastPath = pathName.split('/').filter(boolean).pop()
  return (
    <nav className="flex items-center py-3 bg-white px-5">
      <SidebarTrigger />
      <div className="flex-between w-full">
        <div className="hidden md:block">

        <p className="pl-3 flex items-center">Nazwan <ChevronLeft size={18}/> {lastPath}</p>
        </div>
        <Link href={"/dashboard/admin/products/new"} className="cursor-pointer">
          <Button size={"sm"}>+ Add Product</Button>
        </Link>
        <div className="flex gap-2 items-center border px-8 py-2 rounded-sm cursor-pointer">
          <div>
            <span className="text-sm font-inter">Karim Ullah</span>
            <p className="text-xs font-inter -mt-2">Admin</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar>
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                  className="grayscale"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent sideOffset={10}>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  <User />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive">
                  <LogOut />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default DashNav;
