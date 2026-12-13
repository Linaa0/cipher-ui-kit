import { Badge } from "@/components/ui/Display";
import type { Status } from "./registry";

const TONE = { alpha: "warning", beta: "info", stable: "success" } as const;

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge tone={TONE[status]} className="capitalize">
      {status}
    </Badge>
  );
}
