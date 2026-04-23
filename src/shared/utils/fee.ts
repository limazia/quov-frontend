import { env } from "@/env";

type FeeMode = "fixed" | "percent" | "hybrid";

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export interface FeeConfig {
  mode: FeeMode;
  fixed: number;
  percent: number;
  min: number;
  max?: number;
}

export function getFeeConfig(): FeeConfig {
  return {
    mode: env?.VITE_QUOV_FEE_MODE ?? "fixed",
    fixed: env?.VITE_QUOV_FEE_FIXED ?? 0.5,
    percent: env?.VITE_QUOV_FEE_PERCENT ?? 0,
    min: env?.VITE_QUOV_FEE_MIN ?? 0,
    max: env?.VITE_QUOV_FEE_MAX,
  };
}

export function calcFee(amount: number, cfg: FeeConfig = getFeeConfig()): number {
  const a = Math.max(0, Number(amount) || 0);
  let fee: number;

  switch (cfg.mode) {
    case "percent":
      fee = a * (cfg.percent / 100);
      break;
    case "hybrid":
      fee = a * (cfg.percent / 100);
      if (cfg.min > 0) fee = Math.max(fee, cfg.min);
      if (cfg.max !== undefined) fee = Math.min(fee, cfg.max);
      break;
    case "fixed":
    default:
      fee = cfg.fixed;
      break;
  }

  return round2(fee);
}

/**
 * Human-readable label for the current fee, e.g.:
 *   "R$ 0,50"
 *   "1%"
 *   "1% (mín R$ 0,50 · máx R$ 5,00)"
 */
export function describeFee(cfg: FeeConfig = getFeeConfig()): string {
  const brl = (n: number) =>
    "R$ " +
    n.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  if (cfg.mode === "fixed") return brl(cfg.fixed);
  if (cfg.mode === "percent") return `${cfg.percent}%`;

  const bits: string[] = [`${cfg.percent}%`];
  const inner: string[] = [];
  if (cfg.min > 0) inner.push(`mín ${brl(cfg.min)}`);
  if (cfg.max !== undefined) inner.push(`máx ${brl(cfg.max)}`);
  if (inner.length) bits.push(`(${inner.join(" · ")})`);
  return bits.join(" ");
}
