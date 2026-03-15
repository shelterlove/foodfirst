"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "./brand-logo";

const navItems = [
  {
    href: "/",
    label: "首页"
  },
  {
    href: "/discover",
    label: "按需找店"
  },
  {
    href: "/map",
    label: "地图找店"
  },
  {
    href: "/contribute",
    label: "学生共建"
  },
  {
    href: "/merchant/claim",
    label: "商家入口"
  }
];

export function Navbar() {
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <BrandLogo mode="icon" className="sm:hidden" priority />
            <BrandLogo mode="full" className="hidden sm:block" priority />
          </Link>

          <div className="hidden lg:block">
            <p className="text-lg font-semibold leading-7 text-soy/70 xl:text-xl">
              民以食为天，上学饭为大
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
          <nav className="flex flex-wrap items-center justify-end gap-5 sm:gap-6">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center border-b-2 px-0 py-1 text-base font-semibold transition ${
                    active
                      ? "border-orange text-soy"
                      : "border-transparent text-soy/70 hover:border-divider hover:text-soy"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
