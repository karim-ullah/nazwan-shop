'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
};

const NavMenu = ({ navItems }: { navItems: NavItem[] }) => {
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
