import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HistoryIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

import { useQuovStore } from "@/shared/store";
import { cn } from "@/shared/utils/cn";

import { TxRow } from "../components/transaction-row";

type Tab = "all" | "sent" | "received";

export function HistoryPage() {
  const { transactions } = useQuovStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("all");

  const filtered = transactions.filter((t) =>
    tab === "all"
      ? true
      : tab === "sent"
        ? t.kind === "sent"
        : t.kind === "received",
  );

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "all", label: "Todas", count: transactions.length },
    {
      id: "sent",
      label: "Enviadas",
      count: transactions.filter((t) => t.kind === "sent").length,
    },
    {
      id: "received",
      label: "Recebidas",
      count: transactions.filter((t) => t.kind === "received").length,
    },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
          Histórico
        </div>
        <h1 className="text-2xl tracking-tight text-foreground">
          Todas as transações
        </h1>
      </div>
      <div className="flex items-center gap-1 mb-5 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "relative px-3 py-2.5 text-sm transition-colors",
              tab === t.id
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground/90",
            )}
          >
            {t.label}
            <span className="text-xs font-mono text-muted-foreground/70 ml-1.5">
              {t.count}
            </span>
            {tab === t.id ? (
              <span className="absolute inset-x-3 -bottom-px h-px bg-foreground" />
            ) : null}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <Empty className="border border-dashed border-border rounded-xl">
          <EmptyHeader>
            <EmptyMedia>
              <HistoryIcon className="size-5 text-muted-foreground" />
            </EmptyMedia>
            <EmptyTitle>Nada para mostrar</EmptyTitle>
            <EmptyDescription>
              Tente outro filtro ou envie seu primeiro pagamento para começar.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => navigate("/app/send")}>
              Enviar pagamento
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Card className="divide-y divide-border p-0">
          {filtered.map((tx) => (
            <TxRow
              key={tx.id}
              tx={tx}
              onClick={() => navigate("/app/receipt/" + tx.id)}
            />
          ))}
        </Card>
      )}
    </>
  );
}
