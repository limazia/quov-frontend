import { useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  DownloadIcon,
} from "lucide-react";

import { AmountInput } from "@/components/ui/amount-input";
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
import { Input } from "@/components/ui/input";
import { QuovBadge } from "@/components/ui/quov-badge";
import { QuovField } from "@/components/ui/quov-field";
import { SectionHeader } from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";

import { useQuovActions, useQuovStore } from "@/shared/store";
import { fmtBRL, fmtRel } from "@/shared/utils/format";
import type { Withdrawal } from "@/shared/schemas/quov.schema";

function statusTone(s: Withdrawal["status"]) {
  if (s === "pending") return "warn" as const;
  if (s === "completed") return "success" as const;
  return "danger" as const;
}

function statusLabel(s: Withdrawal["status"]) {
  if (s === "pending") return "pendente";
  if (s === "completed") return "concluído";
  return "rejeitado";
}

export function WithdrawPage() {
  const { balance, withdrawals } = useQuovStore();
  const actions = useQuovActions();
  const [pixKey, setPixKey] = useState("");
  const [amount, setAmount] = useState("");
  const [err, setErr] = useState("");
  const a = Number(amount || 0);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!pixKey.trim()) return setErr("Digite uma chave Pix.");
    if (!a) return setErr("Digite um valor.");
    if (a > balance) return setErr("Saldo insuficiente.");
    const w = actions.requestWithdrawal({ pixKey: pixKey.trim(), amount: a });
    setPixKey("");
    setAmount("");
    toast.success("Saque solicitado", {
      description: fmtBRL(w.amount) + " · ref " + w.id,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6">
      <div>
        <div className="mb-6">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
            Sacar
          </div>
          <h1 className="text-2xl tracking-tight text-foreground">
            Para sua conta bancária
          </h1>
        </div>
        <Card className="p-6 space-y-5">
          <div>
            <div className="text-xs text-muted-foreground mb-2">
              Saldo disponível
            </div>
            <div className="font-mono text-3xl tracking-tight text-foreground">
              {fmtBRL(balance)}
            </div>
          </div>
          <Separator />
          <form onSubmit={onSubmit} className="space-y-4">
            <QuovField
              label="Chave Pix"
              id="pk"
              hint={
                <span className="text-muted-foreground/70">
                  CPF · celular · e-mail · aleatória
                </span>
              }
            >
              <Input
                id="pk"
                className="font-mono"
                placeholder="voce@banco.com / +55 11 9… / 000.000.000-00"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
              />
            </QuovField>
            <QuovField label="Valor" id="wa">
              <AmountInput
                id="wa"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </QuovField>
            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-background/60 border border-border rounded-md p-3">
              <AlertTriangleIcon className="size-3.5 text-amber-500 mt-0.5 shrink-0" />
              <span>
                Saques são processados em até{" "}
                <span className="text-foreground/80">1 dia útil</span>. Você pode
                cancelar uma solicitação pendente antes que ela seja concluída.
              </span>
            </div>
            {err ? <p className="text-xs text-destructive">{err}</p> : null}
            <Button type="submit" size="lg" className="w-full">
              Solicitar saque <ArrowRightIcon className="size-4" />
            </Button>
          </form>
        </Card>
      </div>

      <div>
        <SectionHeader eyebrow="Histórico" title="Saques anteriores" />
        {withdrawals.length === 0 ? (
          <Empty className="border border-dashed border-border rounded-xl">
            <EmptyHeader>
              <EmptyMedia>
                <DownloadIcon className="size-5 text-muted-foreground" />
              </EmptyMedia>
              <EmptyTitle>Nenhum saque ainda</EmptyTitle>
              <EmptyDescription>
                Suas solicitações de saque aparecem aqui.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent />
          </Empty>
        ) : (
          <Card className="divide-y divide-border p-0">
            {withdrawals.map((w) => (
              <div key={w.id} className="flex items-center gap-4 px-4 py-4">
                <span className="grid place-items-center h-9 w-9 rounded-full border border-border shrink-0 text-muted-foreground">
                  <DownloadIcon className="size-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground truncate font-mono">
                    {w.pixKey}
                  </div>
                  <div className="text-xs text-muted-foreground/70 mt-0.5">
                    {w.id} · {fmtRel(w.at)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-foreground/90">
                    {fmtBRL(w.amount)}
                  </div>
                  <div className="mt-1">
                    <QuovBadge tone={statusTone(w.status)}>
                      {statusLabel(w.status)}
                    </QuovBadge>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}
