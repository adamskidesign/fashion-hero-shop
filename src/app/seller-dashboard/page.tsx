import type { Metadata } from "next";
import { SellerDashboardClient } from "./seller-dashboard-client";

export const metadata: Metadata = {
  title: "Panel sprzedawcy — FashionHero",
  description: "Zarządzaj produktami i statystykami sprzedaży na FashionHero.",
};

export default function SellerDashboardPage() {
  return <SellerDashboardClient />;
}
