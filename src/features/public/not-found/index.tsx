import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[960px] px-6 py-32 text-center">
      <div className="font-mono text-xs text-muted-foreground mb-4">
        404 · rota não encontrada
      </div>
      <h1 className="text-5xl tracking-tight mb-4 text-foreground">
        Nada por aqui.
      </h1>
      <p className="text-muted-foreground mb-8">
        Esse link levou a algum lugar invisível.
      </p>
      <Link
        to="/"
        className="inline-flex bg-foreground text-background text-sm font-medium rounded-md px-5 py-3 hover:bg-foreground/90 transition-colors"
      >
        Voltar para o início
      </Link>
    </div>
  );
}
