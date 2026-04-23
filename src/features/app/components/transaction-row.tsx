import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";
import { fmtBRL, fmtRel } from "@/shared/utils/format";
import type { Transaction } from "@/shared/schemas/quov.schema";

interface TxRowProps {
  tx: Transaction;
  onClick?: () => void;
}

export function TxRow({ tx, onClick }: TxRowProps) {
  const sent = tx.kind === "sent";
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-muted/60 transition-colors text-left cursor-pointer"
    >
      <span
        className={cn(
          "grid place-items-center h-9 w-9 rounded-full border shrink-0",
          sent
            ? "border-border text-muted-foreground"
            : "border-green-500/25 text-green-500",
        )}
      >
        {sent ? (
          <ArrowUpRightIcon className="size-4" />
        ) : (
          <ArrowDownLeftIcon className="size-4" />
        )}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm text-foreground truncate font-mono">
            {tx.alias}
          </span>
          <span className="text-xs text-muted-foreground/70">·</span>
          <span className="text-xs text-muted-foreground/70">
            {fmtRel(tx.at)}
          </span>
        </div>
        {tx.msg ? (
          <div className="text-xs text-muted-foreground truncate mt-0.5">
            {tx.msg}
          </div>
        ) : null}
      </div>
      <div
        className={cn(
          "font-mono text-sm tabular-nums",
          sent ? "text-foreground/80" : "text-green-500",
        )}
      >
        {sent ? "−" : "+"}
        {fmtBRL(tx.amount).replace("R$ ", "")}
      </div>
      <ChevronRightIcon className="size-3.5 text-muted-foreground/50 ml-1" />
    </button>
  );
}
