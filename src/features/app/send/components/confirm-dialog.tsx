import { SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { fmtBRL } from "@/shared/utils/format";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  recipient: string;
  amount: number;
  fee: number;
  onConfirm: () => void;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  recipient,
  amount,
  fee,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Confirmar pagamento</DialogTitle>
          <DialogDescription>
            Transferências Pix são finais e não podem ser revertidas.
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-2 gap-y-2 text-sm mb-2">
          <dt className="text-muted-foreground">Para</dt>
          <dd className="font-mono text-foreground text-right truncate">
            {recipient}
          </dd>
          <dt className="text-muted-foreground">Valor</dt>
          <dd className="font-mono text-foreground text-right">
            {fmtBRL(amount)}
          </dd>
          <dt className="text-muted-foreground">Taxa</dt>
          <dd className="font-mono text-foreground/80 text-right">
            {fmtBRL(fee)}
          </dd>
          <dt className="text-muted-foreground">Total</dt>
          <dd className="font-mono text-foreground text-right">
            {fmtBRL(amount + fee)}
          </dd>
        </dl>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>
          <Button className="flex-1" onClick={onConfirm}>
            Enviar <SendIcon className="size-3.5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
