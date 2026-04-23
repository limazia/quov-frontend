import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRightIcon, UserIcon } from "lucide-react";

import { AmountInput } from "@/components/ui/amount-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/assets/logos/logo";
import { QuovField } from "@/components/ui/quov-field";
import { Textarea } from "@/components/ui/textarea";

import { useQuovStore } from "@/shared/store";

export function PublicPayPage() {
  const { alias } = useParams<{ alias: string }>();
  const navigate = useNavigate();
  const { authed } = useQuovStore();
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");

  const onPay = () => {
    navigate(authed ? "/app/send" : "/register");
  };

  return (
    <div className="mx-auto max-w-[480px] px-6 py-20">
      <div className="text-center mb-10">
        <div className="inline-grid place-items-center h-14 w-14 rounded-full border border-border mb-5">
          <UserIcon
            className="size-5 text-muted-foreground"
            strokeWidth={1.5}
          />
        </div>
        <div className="text-xs text-muted-foreground mb-1">
          Você está pagando
        </div>
        <div className="font-mono text-2xl text-foreground">{alias}</div>
        <div className="text-xs text-muted-foreground mt-2">
          Envie um pagamento anônimo via Pix.
        </div>
      </div>

      <Card className="p-6 space-y-5">
        <QuovField label="Valor">
          <AmountInput
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </QuovField>
        <QuovField label="Mensagem (opcional)">
          <Textarea
            rows={3}
            placeholder="Apenas o destinatário verá isto."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            maxLength={140}
          />
          <div className="text-right text-xs text-muted-foreground">
            {msg.length}/140
          </div>
        </QuovField>
        <Button size="lg" className="w-full" onClick={onPay} disabled={!amount}>
          Pagar anonimamente <ArrowRightIcon className="size-4" />
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          {authed
            ? "Você confirma na próxima tela."
            : "Entre ou crie uma conta para enviar."}
        </p>
      </Card>

      <div className="text-center mt-8 text-xs text-muted-foreground">
        Powered by <Logo size={12} className="mx-1 align-middle" />
      </div>
    </div>
  );
}
