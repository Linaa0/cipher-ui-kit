import type { Metadata } from "next";
import { VerifyScreen } from "@/components/screens/VerifyScreen";

export const metadata: Metadata = { title: "Verify by QR" };

export default function Page() {
  return <VerifyScreen />;
}
