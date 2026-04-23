import { useMemo, useState } from "react";
import {
  ExternalLinkIcon,
  MailIcon,
  SearchIcon,
  SendIcon,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { FAQ_ITEMS } from "./faq";
import { FaqItem, SupportChannel } from "./components";

const SUPPORT_EMAIL = "suporte@quov.app";
const SUPPORT_PHONE = "+55 11 98000-0000";
const WHATSAPP_LINK = "https://wa.me/5511980000000";

export function HelpPage() {
  const [open, setOpen] = useState<number>(0);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (i) =>
        i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-[960px] px-6 py-16">
      <div className="mb-10">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
          Ajuda
        </div>
        <h1 className="text-[clamp(32px,5vw,48px)] tracking-[-0.02em] leading-none text-foreground">
          Como podemos ajudar?
        </h1>
        <p className="text-sm text-muted-foreground mt-4 max-w-xl leading-relaxed">
          Respostas rápidas para as dúvidas mais comuns. Se não encontrar o que
          precisa, fale direto com nosso time — respondemos em até 24 horas em
          dias úteis.
        </p>
      </div>

      {/* Support channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
        <SupportChannel
          icon={MailIcon}
          label="E-mail"
          value={SUPPORT_EMAIL}
          hint="Para dúvidas gerais, cadastro, KYC e qualquer assunto não urgente. Resposta em até 24 horas."
          action={
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-md border border-border hover:bg-muted transition-colors"
            >
              <ExternalLinkIcon className="size-3.5" /> Abrir e-mail
            </a>
          }
        />
        <SupportChannel
          icon={SendIcon}
          label="WhatsApp"
          value={SUPPORT_PHONE}
          hint="Atendimento humano, segunda a sexta, das 9h às 18h (horário de Brasília). Ideal para urgências e problemas com pagamentos."
          action={
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-md border border-border hover:bg-muted transition-colors"
            >
              <ExternalLinkIcon className="size-3.5" /> Abrir WhatsApp
            </a>
          }
        />
      </div>

      {/* FAQ */}
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
            Perguntas frequentes
          </div>
          <h2 className="text-lg text-foreground">FAQ</h2>
        </div>
        <div className="relative w-full max-w-[280px]">
          <SearchIcon className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar nas perguntas"
            className="pl-8"
            inputSize="sm"
          />
        </div>
      </div>

      <Card className="px-6">
        {filtered.length === 0 ? (
          <div className="py-14 text-center">
            <div className="text-sm text-foreground/80">
              Nada encontrado para “{query}”.
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Tente outra palavra ou fale com o suporte acima.
            </div>
          </div>
        ) : (
          filtered.map((item, i) => (
            <FaqItem
              key={item.q}
              q={item.q}
              a={item.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))
        )}
      </Card>

      {/* Bottom contact strip */}
      <div className="mt-10 border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="text-sm text-foreground">Ainda com dúvida?</div>
          <div className="text-xs text-muted-foreground mt-1">
            Nosso time responde em português e inglês.
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center gap-2 border border-border text-foreground/90 text-sm font-medium rounded-md px-4 py-2 hover:bg-muted transition-colors"
          >
            <MailIcon className="size-3.5" /> Enviar e-mail
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-medium rounded-md px-4 py-2 hover:bg-foreground/90 transition-colors"
          >
            <SendIcon className="size-3.5" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
