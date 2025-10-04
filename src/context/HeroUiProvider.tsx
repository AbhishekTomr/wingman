"use client";
import React from "react";
import { HeroUIProvider } from "@heroui/react";

function HeroUiProvider({ children }: { children: React.ReactNode }) {
  return <HeroUIProvider>{children}</HeroUIProvider>;
}

export default HeroUiProvider;
