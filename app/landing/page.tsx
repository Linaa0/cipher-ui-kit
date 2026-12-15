import type { Metadata } from "next";
import { LandingPage } from "@/components/blocks/LandingPage";

export const metadata: Metadata = { title: "Landing page" };

export default function Page() {
  return <LandingPage />;
}
