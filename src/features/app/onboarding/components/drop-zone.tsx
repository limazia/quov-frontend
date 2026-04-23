import { useRef, useState } from "react";
import { CheckIcon, FileIcon, UploadIcon } from "lucide-react";

import { cn } from "@/shared/utils/cn";

interface DropZoneProps {
  label: string;
  file: File | null;
  onFile: (f: File) => void;
}

export function DropZone({ label, file, onFile }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f);
  };

  return (
    <div>
      <div className="text-xs text-muted-foreground tracking-wide mb-1.5">
        {label}
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        className={cn(
          "w-full border border-dashed rounded-md px-4 py-8 text-sm transition-colors",
          over
            ? "border-foreground bg-muted"
            : "border-border bg-muted/40 hover:bg-muted",
          file && "border-border/60",
        )}
      >
        {file ? (
          <div className="flex items-center gap-3 text-left">
            <FileIcon className="size-4 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <div className="text-foreground/90 truncate">{file.name}</div>
              <div className="text-xs text-muted-foreground font-mono">
                {(file.size / 1024).toFixed(1)} KB
              </div>
            </div>
            <CheckIcon className="size-4 text-green-500" />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <UploadIcon className="size-4" />
            <div>
              <span className="text-foreground/90">Clique</span> ou arraste um arquivo
            </div>
            <div className="text-xs text-muted-foreground/60 font-mono">
              png · jpg · pdf · até 10 mb
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*,application/pdf"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
      </button>
    </div>
  );
}
