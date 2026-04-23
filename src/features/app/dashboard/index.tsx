import { Link, useNavigate } from "react-router-dom";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  HistoryIcon,
  SendIcon,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from "@/components/ui/empty";
import { SectionHeader } from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";

import { useQuovStore } from "@/shared/store";
import { describeFee } from "@/shared/utils/fee";
import { fmtBRL } from "@/shared/utils/format";

import { TxRow } from "../components/transaction-row";

export function DashboardPage() {
  const { balance, transactions, user } = useQuovStore();
  const navigate = useNavigate();
  const recent = transactions.slice(0, 5);
  const [reais, cents] = fmtBRL(balance).replace("R$ ", "").split(",");

  return (
    <>
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
            Conectado como
          </div>
          <h1 className="text-2xl tracking-tight text-foreground">
            Olá, <span className="font-mono">{user.alias}</span>
          </h1>
        </div>
        <div className="text-xs text-muted-foreground font-mono hidden md:block">
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5">
        <Card className="p-6 sm:p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Saldo disponível
            </span>
          </div>
          <div className="font-mono text-[44px] sm:text-[56px] md:text-[64px] leading-none tracking-tight text-foreground flex items-baseline gap-1.5">
            <span className="text-muted-foreground text-2xl sm:text-3xl mr-1">
              R$
            </span>
            <span>{reais}</span>
            <span className="text-muted-foreground">,{cents}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-auto pt-8 sm:pt-10">
            <Button
              size="lg"
              className="flex-1 sm:flex-none"
              onClick={() => navigate("/app/send")}
            >
              <SendIcon className="size-4" /> Enviar
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="flex-1 sm:flex-none"
              onClick={() => navigate("/app/withdraw")}
            >
              <ArrowDownIcon className="size-4" /> Sacar
            </Button>
            <div className="ml-auto text-xs text-muted-foreground font-mono hidden sm:block">
              taxa · {describeFee()}
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Sua chave pública
            </span>
            <CopyButton value={user.publicKey} />
          </div>
          <div className="font-mono text-sm text-foreground/80 break-all leading-relaxed">
            {user.publicKey}
          </div>
          <Separator className="my-5" />
          <div className="flex items-center justify-between text-sm">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Apelido</div>
              <div className="font-mono text-foreground/80">{user.alias}</div>
            </div>
            <Link
              to="/app/wallet"
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
            >
              Carteira <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </Card>
      </div>

      <div className="mt-10">
        <SectionHeader
          eyebrow="Atividade recente"
          title="Últimas transações"
          action={
            <Link
              to="/app/history"
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
            >
              Ver tudo <ArrowRightIcon className="size-3.5" />
            </Link>
          }
        />
        {recent.length === 0 ? (
          <Empty className="border border-dashed border-border rounded-xl">
            <EmptyHeader>
              <EmptyMedia>
                <HistoryIcon className="size-5 text-muted-foreground" />
              </EmptyMedia>
              <EmptyTitle>Nenhuma transação ainda</EmptyTitle>
              <EmptyDescription>
                Pagamentos enviados ou recebidos aparecem aqui.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm" onClick={() => navigate("/app/send")}>
                Enviar seu primeiro pagamento
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <Card className="divide-y divide-border p-0 gap-0">
            {recent.map((tx) => (
              <TxRow
                key={tx.id}
                tx={tx}
                onClick={() => navigate("/app/receipt/" + tx.id)}
              />
            ))}
          </Card>
        )}
      </div>
    </>
  );
}
