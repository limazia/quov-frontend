import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangleIcon, Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { QuovField } from "@/components/ui/quov-field";
import { SectionHeader } from "@/components/ui/section-header";

import { useQuovActions, useQuovStore } from "@/shared/store";

import { DeleteConfirm, ToggleRow } from "./components";

export function SettingsPage() {
  const { user } = useQuovStore();
  const actions = useQuovActions();
  const navigate = useNavigate();

  const [email, setEmail] = useState(user.email);
  const [pw, setPw] = useState({ curr: "", next: "", conf: "" });
  const [confirmDel, setConfirmDel] = useState(false);

  return (
    <>
      <div className="mb-10">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
          Configurações
        </div>
        <h1 className="text-2xl tracking-tight text-foreground">
          Conta &amp; privacidade
        </h1>
      </div>

      <div className="space-y-5">
        <Card className="p-6">
          <SectionHeader
            eyebrow="Seção 01"
            title="Conta"
            desc="Altere como você faz login."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-4">
              <QuovField label="E-mail" id="em">
                <Input
                  id="em"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  inputSize="sm"
                />
              </QuovField>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  actions.updateUser({ email });
                  toast.success("E-mail atualizado");
                }}
              >
                Atualizar e-mail
              </Button>
            </div>
            <div className="space-y-3">
              <QuovField label="Senha atual">
                <Input
                  type="password"
                  value={pw.curr}
                  onChange={(e) => setPw({ ...pw, curr: e.target.value })}
                  placeholder="••••••••"
                  inputSize="sm"
                />
              </QuovField>
              <QuovField label="Nova senha">
                <Input
                  type="password"
                  value={pw.next}
                  onChange={(e) => setPw({ ...pw, next: e.target.value })}
                  placeholder="••••••••"
                  inputSize="sm"
                />
              </QuovField>
              <QuovField label="Confirmar nova senha">
                <Input
                  type="password"
                  value={pw.conf}
                  onChange={(e) => setPw({ ...pw, conf: e.target.value })}
                  placeholder="••••••••"
                  inputSize="sm"
                />
              </QuovField>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (!pw.curr || !pw.next)
                    return toast.error("Preencha os dois campos");
                  if (pw.next !== pw.conf)
                    return toast.error("As senhas não coincidem");
                  setPw({ curr: "", next: "", conf: "" });
                  toast.success("Senha alterada");
                }}
              >
                Alterar senha
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader eyebrow="Seção 02" title="Privacidade" />
          <ToggleRow
            title="Exibir meu apelido publicamente"
            desc="Permite que pessoas encontrem sua página de pagamento em quov.app/p/[apelido]. Desligue para que o apelido funcione apenas por chave."
            checked={user.aliasPublic}
            onChange={(v) => actions.updateUser({ aliasPublic: v })}
          />
        </Card>

        <Card className="p-6">
          <SectionHeader eyebrow="Seção 03" title="Notificações" />
          <ToggleRow
            title="Notificações por e-mail"
            desc="Receba um e-mail ao receber um pagamento ou quando um saque for concluído."
            checked={user.emailNotifications}
            onChange={(v) => actions.updateUser({ emailNotifications: v })}
          />
        </Card>

        <Card className="p-0 overflow-hidden border-destructive/30 ring-1 ring-destructive/10">
          <div className="flex items-start gap-3 border-b border-destructive/20 bg-destructive/5 px-6 py-5">
            <div className="grid place-items-center h-9 w-9 rounded-full bg-destructive/10 border border-destructive/20 text-destructive shrink-0">
              <AlertTriangleIcon className="size-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.18em] text-destructive/80 mb-1">
                Zona de perigo
              </div>
              <h2 className="text-base text-foreground">Excluir conta</h2>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Essa ação é permanente. Você perderá acesso ao apelido, à chave
                pública e ao histórico de transações.
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <ul className="grid gap-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1 rounded-full bg-destructive/70 shrink-0" />
                <span>
                  Seu saldo deve estar em{" "}
                  <span className="font-mono text-foreground">R$ 0,00</span>{" "}
                  antes de excluir.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1 rounded-full bg-destructive/70 shrink-0" />
                <span>
                  Sua chave pública será invalidada imediatamente — QR codes e
                  links de pagamento deixarão de funcionar.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1 rounded-full bg-destructive/70 shrink-0" />
                <span>
                  Não é possível recuperar a conta depois — nem com suporte.
                </span>
              </li>
            </ul>

            {!confirmDel ? (
              <div className="flex justify-end">
                <Button
                  variant="destructive"
                  onClick={() => setConfirmDel(true)}
                  className="w-full sm:w-auto"
                >
                  <Trash2Icon className="size-3.5" /> Excluir conta
                </Button>
              </div>
            ) : (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-4 space-y-3">
                <div className="text-sm text-destructive/90">
                  Para confirmar, digite{" "}
                  <span className="font-mono text-foreground">EXCLUIR</span>{" "}
                  abaixo.
                </div>
                <DeleteConfirm
                  onConfirm={() => {
                    actions.deleteAccount();
                    navigate("/");
                  }}
                  onCancel={() => setConfirmDel(false)}
                />
              </div>
            )}
          </div>
        </Card>
      </div>
    </>
  );
}
