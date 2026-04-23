import { useState } from "react";
import { toast } from "sonner";
import { RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { FakeQR } from "@/components/ui/fake-qr";

import { useQuovActions, useQuovStore } from "@/shared/store";
import { fmtBRL } from "@/shared/utils/format";

export function WalletPage() {
  const { balance, user } = useQuovStore();
  const actions = useQuovActions();
  const [confirmRegen, setConfirmRegen] = useState(false);
  const shareUrl = `quov.app/p/${user.alias}`;

  return (
    <>
      <div className="mb-8">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
          Carteira
        </div>
        <h1 className="text-2xl tracking-tight text-foreground">
          Sua chave &amp; saldo
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-6 lg:col-span-1">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
            Saldo
          </div>
          <div className="font-mono text-3xl tracking-tight text-foreground">
            {fmtBRL(balance)}
          </div>
          <div className="mt-4 text-xs text-muted-foreground/70">
            Última atualização agora
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Chave pública
            </div>
            <CopyButton value={user.publicKey} />
          </div>
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
            <FakeQR size={160} seed={user.publicKey} />
            <div className="flex-1 min-w-0 space-y-4 w-full">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Chave</div>
                <div className="font-mono text-sm text-foreground/90 break-all select-all">
                  {user.publicKey}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Apelido</div>
                <div className="font-mono text-sm text-foreground/90">
                  {user.alias}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Link de compartilhamento
            </div>
            <CopyButton value={"https://" + shareUrl} />
          </div>
          <div className="bg-background/60 border border-border rounded-md px-3 py-3 font-mono text-sm text-foreground/90 break-all select-all">
            https://{shareUrl}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Qualquer pessoa com este link pode te enviar um Pix anônimo. Não é
            necessário login para pagar.
          </p>
        </Card>

        <Card className="p-6 ring-amber-500/20">
          <div className="flex items-center gap-2 mb-2">
            <RefreshCwIcon className="size-4 text-amber-500" />
            <div className="text-sm text-foreground">Gerar nova chave</div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Sua chave pública antiga deixa de funcionar imediatamente. Quem tiver
            o link com seu apelido verá uma página atualizada — mas QR codes
            salvos deixarão de resolver. Transações anteriores são preservadas.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {!confirmRegen ? (
              <Button variant="outline" onClick={() => setConfirmRegen(true)}>
                <RefreshCwIcon className="size-3.5" /> Gerar nova
              </Button>
            ) : (
              <>
                <Button
                  variant="destructive"
                  onClick={() => {
                    actions.regenerateKey();
                    setConfirmRegen(false);
                    toast.success("Chave regenerada", {
                      description: "Sua chave pública antiga agora é inválida.",
                    });
                  }}
                >
                  Sim, gerar nova
                </Button>
                <Button variant="ghost" onClick={() => setConfirmRegen(false)}>
                  Cancelar
                </Button>
              </>
            )}
          </div>
        </Card>
      </div>
    </>
  );
}
