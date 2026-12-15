import type { Metadata } from "next";
import { LandRecordScreen } from "@/components/screens/LandRecordScreen";

export const metadata: Metadata = { title: "Land record detail" };

export default function Page() {
  return <LandRecordScreen />;
}
