import type { RequestStatus } from "@/app/generated/prisma/enums";
import { STATUS_CONFIG } from "@/lib/utils";

export default function StatusBadge({ status }: { status: RequestStatus }) {
  const { label, badge } = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.75 text-[11px] font-semibold ${badge}`}
    >
      {label}
    </span>
  );
}
