import React from "react";
import { HeroUIProvider } from "@heroui/react";

function HeroUiProvider({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider className="flex flex-col flex-1">{children}</HeroUIProvider>
  );
}

export default HeroUiProvider;
