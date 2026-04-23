import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangleIcon, ArrowLeftIcon, DownloadIcon } from "lucide-react";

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
import { Logo } from "@/assets/logos/logo";
import { QuovBadge } from "@/components/ui/quov-badge";

import { useQuovStore } from "@/shared/store";
import { fmtBRL, fmtDate, fmtTime } from "@/shared/utils/format";
import type { Transaction } from "@/shared/schemas/quov.schema";

function txKindLabel(k: Transaction["kind"]) {
  return k === "sent" ? "Enviado" : "Recebido";
}

function statusLabel(s: Transaction["status"]) {
  if (s === "completed") return "concluído";
  if (s === "pending") return "pendente";
  return "falhou";
}

export function ReceiptPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { transactions, user } = useQuovStore();
  const tx = transactions.find((t) => t.id === id);

  if (!tx) {
    return (
      <Empty className="border border-dashed border-border rounded-xl">
        <EmptyHeader>
          <EmptyMedia>
            <AlertTriangleIcon className="size-5 text-muted-foreground" />
          </EmptyMedia>
          <EmptyTitle>Comprovante não encontrado</EmptyTitle>
          <EmptyDescription>
            Não achamos essa transação na sua conta.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={() => navigate("/app/history")}>
            Voltar ao histórico
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  const sent = tx.kind === "sent";
  const rows: [string, React.ReactNode][] = [
    ["ID da transação", <span className="font-mono">{tx.id}</span>],
    ["Tipo", <span>{txKindLabel(tx.kind)}</span>],
    ["Data", <span className="font-mono">{fmtDate(tx.at)}</span>],
    ["Hora", <span className="font-mono">{fmtTime(tx.at)}</span>],
    ["Valor", <span className="font-mono">{fmtBRL(tx.amount)}</span>],
    ["Taxa", <span className="font-mono">{fmtBRL(tx.fee)}</span>],
    [
      "Remetente",
      <span className="font-mono">{sent ? user.alias : "Anônimo"}</span>,
    ],
    [
      "Destinatário",
      <span className="font-mono">{sent ? tx.alias : user.alias}</span>,
    ],
  ];

  return (
    <div className="max-w-[480px] mx-auto">
      <Link
        to="/app/history"
        className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 mb-6 transition-colors"
      >
        <ArrowLeftIcon className="size-3.5" /> Voltar ao histórico
      </Link>

      <Card className="overflow-hidden p-0">
        <div className="p-8 border-b border-border">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground ml-2">
                Comprovante
              </span>
            </div>
            <QuovBadge tone={tx.status === "completed" ? "success" : "warn"}>
              {statusLabel(tx.status)}
            </QuovBadge>
          </div>
          <div className="text-xs text-muted-foreground mb-2">
            {txKindLabel(tx.kind)}
          </div>
          <div className="font-mono text-[44px] leading-none tracking-tight text-foreground">
            {sent ? "−" : "+"}
            {fmtBRL(tx.amount)}
          </div>
        </div>

        <dl className="p-8 space-y-4 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="text-foreground/90 text-right truncate">{v}</dd>
            </div>
          ))}
          {tx.msg ? (
            <div className="pt-4 mt-4 border-t border-border">
              <dt className="text-muted-foreground mb-2">Mensagem</dt>
              <dd className="text-foreground/90 italic leading-relaxed">
                “{tx.msg}”
              </dd>
            </div>
          ) : null}
        </dl>
      </Card>

      <div className="flex gap-3 mt-5">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => navigate("/app/history")}
        >
          Voltar ao histórico
        </Button>
        <Button className="flex-1" onClick={() => window.print()}>
          <DownloadIcon className="size-4" /> Baixar comprovante
        </Button>
      </div>
    </div>
  );
}
