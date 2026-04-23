import { Switch } from "@/components/ui/switch";

interface ToggleRowProps {
  title: string;
  desc?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function ToggleRow({ title, desc, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-start gap-4 justify-between py-3">
      <div className="flex-1">
        <div className="text-sm text-foreground">{title}</div>
        {desc ? (
          <div className="text-xs text-muted-foreground mt-1 leading-relaxed max-w-md">
            {desc}
          </div>
        ) : null}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
