import type { Metadata } from "next";
import { PermitScreen } from "@/components/screens/PermitScreen";

export const metadata: Metadata = { title: "Permit application" };

export default function Page() {
  return <PermitScreen />;
}
