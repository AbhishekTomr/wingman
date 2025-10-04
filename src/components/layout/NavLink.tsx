"use client";
import { NavbarItem } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

type Props = {
  children: React.ReactNode;
  href: string;
};

function NavLink({ children, href }: Props) {
  const pathname = usePathname();
  return (
    <NavbarItem as={Link} href={href} isActive={pathname === href}>
      {children}
    </NavbarItem>
  );
}

export default NavLink;
