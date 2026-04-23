import { AlertTriangleIcon } from "lucide-react";

import { getEnvValidationMessages } from "@/env";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function EnvConfigBanner() {
  const messages = getEnvValidationMessages();
  if (messages.length === 0) return null;

  return (
    <header>
      <Alert
        variant="destructive"
        className="border-destructive/50 rounded-none"
      >
        <AlertTriangleIcon />
        <AlertTitle>Configuração de ambiente incompleta ou inválida</AlertTitle>
        <AlertDescription className="text-destructive/95">
          <p className="mb-2 font-medium text-foreground">
            Variáveis obrigatórias do{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">.env</code>{" "}
            estão ausentes ou incorretas. Sem elas a aplicação pode falhar
            silenciosamente e deixar a tela em branco.
          </p>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {messages.map((msg) => (
              <li key={msg}>{msg}</li>
            ))}
          </ul>
        </AlertDescription>
      </Alert>
    </header>
  );
}
