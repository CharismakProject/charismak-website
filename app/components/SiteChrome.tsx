"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import CatalogueRuntime from "@/components/pricing/catalogue-runtime";
import MarketPriceRuntime from "@/components/pricing/market-price-runtime";
import { FestiveStrip } from "@/components/festive/festive";
import Navbar from "./Navbar";
import NavigationProgress from "./NavigationProgress";

type Props = {
  children: ReactNode;
  footer: ReactNode;
  festive: boolean;
};

export default function SiteChrome({ children, footer, festive }: Props) {
  const pathname = usePathname();
  const estimatorApp = pathname.startsWith("/estimator/app");
  const executiveProfile = pathname === "/md-profile";
  const needsLivePricing = pathname.startsWith("/prices") || pathname.startsWith("/estimator");
  const needsCatalogueOnly = pathname.startsWith("/price-admin") || pathname.startsWith("/catalogue-admin");

  if (estimatorApp) {
    return (
      <>
        <NavigationProgress />
        <MarketPriceRuntime />
        {children}
      </>
    );
  }

  if (executiveProfile) {
    return <><NavigationProgress />{children}</>;
  }

  return (
    <>
      <NavigationProgress />
      {needsLivePricing ? <MarketPriceRuntime /> : needsCatalogueOnly ? <CatalogueRuntime /> : null}
      <Navbar />
      {pathname.startsWith("/admin") || pathname === "/construction-explorer" ? null : <FestiveStrip initial={festive} />}
      {children}
      {footer}
    </>
  );
}
