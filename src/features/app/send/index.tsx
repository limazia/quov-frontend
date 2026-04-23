import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

import { AmountInput } from "@/components/ui/amount-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PasteInput } from "@/components/ui/paste-input";
import { QuovField } from "@/components/ui/quov-field";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import { useQuovActions, useQuovStore } from "@/shared/store";
import { calcFee } from "@/shared/utils/fee";
import { fmtBRL } from "@/shared/utils/format";
import type { Transaction } from "@/shared/schemas/quov.schema";

import { ConfirmDialog } from "./components";

export function SendPage() {
  const navigate = useNavigate();
  const { balance } = useQuovStore();
  const actions = useQuovActions();

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState<Transaction | null>(null);
  const [err, setErr] = useState("");

  const a = Number(amount || 0);
  const fee = calcFee(a);
  const enough = a > 0 && a + fee <= balance;
  const recipientValid = recipient.trim().length >= 3;

  const onReview = () => {
    setErr("");
    if (!recipientValid) return setErr("Digite uma chave pública ou apelido válido.");
    if (!a) return setErr("Digite um valor.");
    if (!enough) return setErr("Saldo insuficiente.");
    setConfirming(true);
  };

  const onConfirm = () => {
    const tx = actions.sendPayment({
      recipient: recipient.trim(),
      amount: a,
      msg: msg.trim(),
    });
    setDone(tx);
    setConfirming(false);
    toast.success("Pagamento enviado", {
      description: fmtBRL(a) + " para " + recipient.trim(),
    });
  };

  if (done) {
    return (
      <div className="w-full">
        <Card className="p-6 sm:p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="grid place-items-center h-10 w-10 rounded-full bg-green-500/10 border border-green-500/20 text-green-500">
              <CheckIcon className="size-4" />
            </div>
            <div>
              <h1 className="text-xl text-foreground">Pagamento enviado</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Seu Pix foi concluído anonimamente.
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
            <dt className="text-muted-foreground">Valor</dt>
            <dd className="font-mono text-foreground text-right">
              {fmtBRL(done.amount)}
            </dd>
            <dt className="text-muted-foreground">Para</dt>
            <dd className="font-mono text-foreground text-right truncate">
              {done.alias}
            </dd>
            <dt className="text-muted-foreground">Taxa</dt>
            <dd className="font-mono text-foreground/80 text-right">
              {fmtBRL(done.fee)}
            </dd>
            <dt className="text-muted-foreground">Referência</dt>
            <dd className="font-mono text-foreground/80 text-right">
              {done.id}
            </dd>
          </dl>
          <div className="flex gap-3 mt-8">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setDone(null);
                setRecipient("");
                setAmount("");
                setMsg("");
              }}
            >
              Enviar outro
            </Button>
            <Button
              className="flex-1"
              onClick={() => navigate("/app/receipt/" + done.id)}
            >
              Ver comprovante <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
          Enviar pagamento
        </div>
        <h1 className="text-2xl tracking-tight text-foreground">
          Para quem vai?
        </h1>
      </div>
      <Card className="p-6 space-y-5">
        <QuovField label="Destinatário · chave pública ou apelido" id="rcp">
          <PasteInput
            id="rcp"
            placeholder="qvk_… ou apelido-nome-07"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
        </QuovField>
        <QuovField
          label="Valor"
          id="amt"
          hint={
            <span className="text-muted-foreground/70 font-mono">
              Saldo {fmtBRL(balance)}
            </span>
          }
        >
          <AmountInput
            id="amt"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </QuovField>
        <QuovField label="Mensagem anônima (opcional)">
          <Textarea
            rows={3}
            maxLength={140}
            placeholder="Apenas o destinatário verá isto."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <div className="text-right text-xs text-muted-foreground font-mono">
            {msg.length}/140
          </div>
        </QuovField>

        <div className="rounded-md border border-border bg-background/60 p-4 text-sm">
          <div className="flex justify-between py-1">
            <span className="text-muted-foreground">Você envia</span>
            <span className="font-mono text-foreground">{fmtBRL(a)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-muted-foreground">Taxa</span>
            <span className="font-mono text-foreground/80">{fmtBRL(fee)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between py-1">
            <span className="text-foreground/80">Eles recebem</span>
            <span className="font-mono text-foreground">{fmtBRL(a)}</span>
          </div>
        </div>
        {err ? <p className="text-xs text-destructive">{err}</p> : null}
        <Button
          size="lg"
          className="w-full"
          onClick={onReview}
          disabled={!recipientValid || !a}
        >
          Confirmar & enviar <ArrowRightIcon className="size-4" />
        </Button>
      </Card>

      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        recipient={recipient}
        amount={a}
        fee={fee}
        onConfirm={onConfirm}
      />
    </div>
  );
}
