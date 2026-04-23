import { Link } from "react-router-dom";
import { ArrowRightIcon, ShieldIcon, ZapIcon, CircleIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { describeFee } from "@/shared/utils/fee";

const FEATURES = [
  {
    icon: ShieldIcon,
    title: "Anônimo",
    body: "Sem nomes nas transferências. Os remetentes aparecem apenas como apelidos. Sua identidade fica com o seu banco — nunca com a outra parte.",
  },
  {
    icon: ZapIcon,
    title: "Instantâneo",
    body: "Construído sobre o Pix. Pagamentos caem em segundos, 24/7, sem intermediários e sem janela de espera.",
  },
  {
    icon: CircleIcon,
    title: "Simples",
    body: "Uma chave. Um link. Um valor. Sem números de conta, sem código de agência, sem ruído na tela.",
  },
] as const;

export function LandingPage() {
  return (
    <section className="mx-auto max-w-[960px] px-6 pt-24 pb-24">
      <div className="max-w-3xl">
        <h1 className="text-[clamp(42px,7vw,88px)] leading-[0.95] tracking-[-0.03em] text-foreground">
          Envie dinheiro.
          <br />
          <span className="text-muted-foreground">Fique invisível.</span>
        </h1>
        <p className="text-muted-foreground text-lg mt-8 max-w-xl leading-relaxed">
          A Quov é uma camada anônima sobre o Pix. Compartilhe uma chave
          pública, receba de qualquer pessoa e pague sem revelar quem você é —
          sem nomes, sem números de conta, sem ruído.
        </p>
        <div className="flex items-center gap-3 mt-10">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-medium rounded-md px-5 py-3 hover:bg-foreground/90 transition-colors"
          >
            Começar <ArrowRightIcon className="size-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 border border-border text-foreground/90 text-sm font-medium rounded-md px-5 py-3 hover:bg-muted transition-colors"
          >
            Entrar
          </Link>
        </div>
      </div>

      {/* Key-preview + How it works */}
      <div className="mt-20 grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-8 items-stretch">
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Sua chave pública
            </span>
          </div>
          <div className="font-mono text-sm text-foreground/80 break-all leading-relaxed select-all">
            qvk_9a2b4c6d8e0f1a3b5c7d9e2f4a6b8c0d1e3f5a7b
          </div>
          <Separator className="my-6" />
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Apelido</div>
              <div className="font-mono text-foreground/80">veiled-fern-09</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">
                Compartilhar
              </div>
              <div className="font-mono text-foreground/80 truncate">
                quov.app/p/veiled-fern-09
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Taxa</div>
              <div className="font-mono text-foreground/80">{describeFee()}</div>
            </div>
          </div>
        </Card>

        <Card className="p-8 flex flex-col">
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-6">
            Como funciona
          </div>
          <ol className="space-y-5 flex-1">
            {[
              "Crie uma conta Quov com um KYC mínimo.",
              "Compartilhe sua chave pública ou link de apelido.",
              "Receba de qualquer um e pague sem revelar quem você é.",
            ].map((s, i) => (
              <li key={s} className="flex gap-4 text-sm text-foreground/80">
                <span className="font-mono text-muted-foreground/70 w-6 shrink-0">
                  0{i + 1}
                </span>
                <span className="leading-relaxed">{s}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Features */}
      <div className="mt-24">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-8">
          Princípios
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border rounded-xl overflow-hidden">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-background p-8">
                <Icon
                  className="size-5 text-foreground mb-5"
                  strokeWidth={1.5}
                />
                <div className="text-foreground mb-2">{f.title}</div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {f.body}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-24 border-t border-border pt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <h2 className="text-3xl tracking-tight max-w-md text-foreground">
          Pague como nunca pagou antes.
        </h2>
        <div className="flex gap-3">
          <Link
            to="/register"
            className="inline-flex bg-foreground text-background text-sm font-medium rounded-md px-5 py-3 hover:bg-foreground/90 transition-colors"
          >
            Criar conta
          </Link>
          <Link
            to="/login"
            className="inline-flex border border-border text-foreground/80 text-sm font-medium rounded-md px-5 py-3 hover:bg-muted transition-colors"
          >
            Entrar
          </Link>
        </div>
      </div>
    </section>
  );
}
