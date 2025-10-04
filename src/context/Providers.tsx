"use client";
import HeroUiProvider from "@/context/HeroUiProvider";
import React from "react";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <HeroUiProvider>{children}</HeroUiProvider>;
};

export default Providers;
