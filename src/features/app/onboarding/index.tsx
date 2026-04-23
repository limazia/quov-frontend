import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { QuovField } from "@/components/ui/quov-field";

import { useQuovActions } from "@/shared/store";
import { cn } from "@/shared/utils/cn";

import { DropZone, StepDots } from "./components";

function maskCPF(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

type FormState = {
  name: string;
  cpf: string;
  dob: string;
  docType: "RG" | "CNH";
  docNumber: string;
  front: File | null;
  back: File | null;
  terms: boolean;
};

export function OnboardingPage() {
  const navigate = useNavigate();
  const actions = useQuovActions();
  const [step, setStep] = useState<1 | 2>(1);
  const [f, setF] = useState<FormState>({
    name: "",
    cpf: "",
    dob: "",
    docType: "RG",
    docNumber: "",
    front: null,
    back: null,
    terms: false,
  });
  const [err, setErr] = useState("");

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setF((x) => ({ ...x, [k]: v }));

  const next = () => {
    setErr("");
    if (step === 1) {
      if (!f.name || f.cpf.replace(/\D/g, "").length !== 11 || !f.dob)
        return setErr(
          "Preencha todos os campos. O CPF precisa ter 11 dígitos.",
        );
      setStep(2);
    } else {
      if (!f.docNumber || !f.front || !f.back)
        return setErr("Envie a frente e o verso do documento.");
      if (!f.terms)
        return setErr("Você precisa aceitar os Termos para continuar.");
      actions.updateUser({ name: f.name });
      actions.finishOnboarding();
      navigate("/app");
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
          Verificação
        </div>
        <h1 className="text-2xl tracking-tight text-foreground">
          Verificar identidade
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
          Uma etapa única. Seus documentos nunca aparecem para os destinatários
          dos pagamentos.
        </p>
      </div>
      <StepDots step={step} total={2} />
      {step === 1 ? (
        <Card className="p-6 space-y-4">
          <QuovField label="Nome completo" id="n">
            <Input
              id="n"
              value={f.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Como está no seu documento"
            />
          </QuovField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <QuovField label="CPF" id="cpf">
              <Input
                id="cpf"
                inputMode="numeric"
                className="font-mono"
                placeholder="000.000.000-00"
                value={f.cpf}
                onChange={(e) => set("cpf", maskCPF(e.target.value))}
              />
            </QuovField>
            <QuovField label="Data de nascimento" id="dob">
              <Input
                id="dob"
                type="date"
                className="font-mono"
                value={f.dob}
                onChange={(e) => set("dob", e.target.value)}
              />
            </QuovField>
          </div>
          {err ? <p className="text-xs text-destructive">{err}</p> : null}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Button
              onClick={next}
              className="w-full flex-1 sm:w-auto"
              size="lg"
            >
              Continuar <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6 space-y-5">
          <QuovField label="Tipo de documento">
            <div className="grid grid-cols-2 gap-2">
              {(["RG", "CNH"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set("docType", t)}
                  className={cn(
                    "rounded-md border px-4 py-3 text-sm text-left transition-colors",
                    f.docType === t
                      ? "border-foreground bg-muted text-foreground"
                      : "border-border bg-muted/40 text-muted-foreground hover:bg-muted",
                  )}
                >
                  <div className="font-mono text-xs text-muted-foreground mb-1">
                    {t === "RG" ? "identidade" : "habilitação"}
                  </div>
                  <div>{t}</div>
                </button>
              ))}
            </div>
          </QuovField>
          <QuovField label="Número do documento" id="docnum">
            <Input
              id="docnum"
              className="font-mono"
              placeholder={f.docType === "RG" ? "12.345.678-9" : "00000000000"}
              value={f.docNumber}
              onChange={(e) => set("docNumber", e.target.value)}
            />
          </QuovField>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <DropZone
              label="Documento — frente"
              file={f.front}
              onFile={(file) => set("front", file)}
            />
            <DropZone
              label="Documento — verso"
              file={f.back}
              onFile={(file) => set("back", file)}
            />
          </div>
          <label className="inline-flex items-start gap-2.5 cursor-pointer text-sm text-foreground/80">
            <Checkbox
              checked={f.terms}
              onCheckedChange={(v) => set("terms", Boolean(v))}
              className="mt-[2px]"
            />
            <span className="leading-snug">
              Aceito os{" "}
              <Link to="/terms" className="text-foreground hover:underline">
                Termos de Serviço
              </Link>{" "}
              e a{" "}
              <Link to="/privacy" className="text-foreground hover:underline">
                Política de Privacidade
              </Link>
              .
            </span>
          </label>
          {err ? <p className="text-xs text-destructive">{err}</p> : null}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center gap-1.5 border border-border text-foreground/80 text-sm font-medium rounded-md px-4 py-2 hover:bg-muted transition-colors sm:inline-flex"
            >
              <ArrowLeftIcon className="size-3.5" /> Voltar
            </button>
            <Button
              onClick={next}
              className="w-full flex-1 sm:w-auto"
              size="lg"
            >
              Concluir <CheckIcon className="size-4" />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
