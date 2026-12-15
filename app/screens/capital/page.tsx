import type { Metadata } from "next";
import { CapitalScreen } from "@/components/screens/CapitalScreen";

export const metadata: Metadata = { title: "Capital portfolio" };

export default function Page() {
  return <CapitalScreen />;
}
