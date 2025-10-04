import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/react";
import Link from "next/link";
import React from "react";
import { GiMatchTip } from "react-icons/gi";
import NavLink from "./NavLink";

const TopNav = () => {
  return (
    <Navbar
      className="bg-gradient-to-r from-purple-500 to-purple-700"
      maxWidth="xl"
      classNames={{
        item: [
          "text-xl",
          "text-white",
          "uppercase",
          "data-[active=true]:text-yellow-200",
        ],
      }}
    >
      <NavbarBrand as={Link} href={"/"}>
        <GiMatchTip size={40} />
        <div className="font-bold text-3xl">
          <span>Wingman</span>
        </div>
      </NavbarBrand>
      <NavbarContent justify="center">
        <NavLink href="/matches">Matches</NavLink>
        <NavLink href="/lists">Lists</NavLink>
        <NavLink href="/messages">Messages</NavLink>
      </NavbarContent>
      <NavbarContent justify="end">
        <Button
          as={Link}
          href="/login"
          variant="bordered"
          className="text-white"
        >
          Login
        </Button>
        <Button
          as={Link}
          href="/register"
          variant="bordered"
          className="text-white"
        >
          Register
        </Button>
      </NavbarContent>
    </Navbar>
  );
};

export default TopNav;
