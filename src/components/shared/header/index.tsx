import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/../public/logo.png";
import UserFavCart from "./userFavCart";
import Search from "./search";
import NavMenu from "./navItems";

const Header = () => {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Panjabi", href: "/shop?category=Panjabi" },
    { label: "Jubba", href: "/shop?category=Jubba" },
    { label: "Attar", href: "/shop?category=Attar" },
    { label: "Tupi", href: "/shop?category=Tupi" },
    { label: "Essentials", href: "/shop?category=Essentials" },
  ];
  return (
    <header className="w-full border-b py-3">
      <div className="wrapper flex-between flex-col gap-2">
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-3 sm:flex-nowrap sm:gap-3">
          {/* logo */}
          <div className="flex shrink-0 items-center">
            <Link href="/" className="inline-flex items-center">
              <Image
                src={Logo}
                alt={`${APP_NAME} logo`}
                priority
                width={110}
                height={40}
                className="h-auto w-[60px] lg:w-[80px] object-contain"
              />
            </Link>
          </div>

          {/* search and navigation */}
          <div className="order-3 min-w-0 basis-full sm:order-2 sm:flex-1 sm:basis-auto lg:flex-none">
            <Search />
          </div>
          {/* user, favorites, cart */}
          <div className="order-2 shrink-0 sm:order-3">
            <UserFavCart />
          </div>
        </div>
        <div>
          {/* navigation */}
          <NavMenu navItems={navItems} />
        </div>
      </div>
    </header>
  );
};

export default Header;
