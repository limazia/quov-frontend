import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { calcFee } from "@/shared/utils/fee";
import { genId, genPubKey } from "@/shared/utils/generators";
import type {
  QuovState,
  Transaction,
  Withdrawal,
} from "@/shared/schemas/quov.schema";

const STORAGE_KEY = "quov.v1";

function initialSeed(): QuovState {
  const now = Date.now();
  const d = (mins: number) => new Date(now - mins * 60000).toISOString();
  const txs: Transaction[] = [
    { id: "TX-" + genId(8), kind: "received", alias: "silent-otter-07", amount: 240, fee: 0, at: d(60 * 6), msg: "for the books", status: "completed" },
    { id: "TX-" + genId(8), kind: "sent", alias: "north-wren-22", amount: 85.5, fee: 0.5, at: d(60 * 24), msg: "", status: "completed" },
    { id: "TX-" + genId(8), kind: "received", alias: "ember-lark-13", amount: 1200, fee: 0, at: d(60 * 26), msg: "thanks — see you friday", status: "completed" },
    { id: "TX-" + genId(8), kind: "sent", alias: "pale-ibis-41", amount: 32, fee: 0.5, at: d(60 * 50), msg: "", status: "completed" },
    { id: "TX-" + genId(8), kind: "received", alias: "dim-heron-04", amount: 540, fee: 0, at: d(60 * 72), msg: "", status: "completed" },
    { id: "TX-" + genId(8), kind: "sent", alias: "calm-crane-88", amount: 120, fee: 0.5, at: d(60 * 96), msg: "rent share", status: "completed" },
    { id: "TX-" + genId(8), kind: "sent", alias: "swift-rook-56", amount: 18, fee: 0.5, at: d(60 * 120), msg: "", status: "completed" },
  ];
  const balance =
    txs.reduce(
      (s, t) => s + (t.kind === "received" ? t.amount : -(t.amount + t.fee)),
      0,
    ) + 3482.17;
  const withdrawals: Withdrawal[] = [
    { id: "WD-" + genId(6), pixKey: "you@quov.app", amount: 500, status: "completed", at: new Date(now - 86400000 * 3).toISOString() },
    { id: "WD-" + genId(6), pixKey: "+55 11 9 1234 5678", amount: 120, status: "pending", at: new Date(now - 3600000 * 4).toISOString() },
    { id: "WD-" + genId(6), pixKey: "041.827.992-11", amount: 80, status: "rejected", at: new Date(now - 86400000 * 7).toISOString() },
  ];
  return {
    authed: true,
    onboarded: true,
    user: {
      name: "You",
      email: "you@quov.app",
      alias: "veiled-fern-09",
      publicKey: "qvk_9a2b4c6d8e0f1a3b5c7d9e2f4a6b8c0d1e3f5a7b",
      aliasPublic: true,
      emailNotifications: true,
    },
    balance: Number(balance.toFixed(2)),
    transactions: txs,
    withdrawals,
  };
}

function loadState(): QuovState {
  if (typeof window === "undefined") return initialSeed();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as QuovState;
  } catch {
    // ignore
  }
  const seed = initialSeed();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  } catch {
    // ignore
  }
  return seed;
}

type StoreActions = {
  signIn: () => void;
  signOut: () => void;
  register: () => void;
  finishOnboarding: () => void;
  updateUser: (patch: Partial<QuovState["user"]>) => void;
  regenerateKey: () => void;
  sendPayment: (input: { recipient: string; amount: number; msg?: string }) => Transaction;
  requestWithdrawal: (input: { pixKey: string; amount: number }) => Withdrawal;
  deleteAccount: () => void;
};

type StoreContextValue = QuovState & { actions: StoreActions };

const StoreContext = createContext<StoreContextValue | null>(null);

export function QuovStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuovState>(() => loadState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const actions = useMemo<StoreActions>(() => {
    const reset = () => setState(initialSeed());
    return {
      signIn: () => setState((s) => ({ ...s, authed: true })),
      signOut: () => setState((s) => ({ ...s, authed: false })),
      register: () => setState((s) => ({ ...s, authed: true, onboarded: false })),
      finishOnboarding: () => setState((s) => ({ ...s, onboarded: true })),
      updateUser: (patch) =>
        setState((s) => ({ ...s, user: { ...s.user, ...patch } })),
      regenerateKey: () =>
        setState((s) => ({ ...s, user: { ...s.user, publicKey: genPubKey() } })),
      sendPayment: ({ recipient, amount, msg }) => {
        const amt = Number(amount);
        const fee = calcFee(amt);
        const tx: Transaction = {
          id: "TX-" + genId(8),
          kind: "sent",
          alias: recipient,
          amount: amt,
          fee,
          at: new Date().toISOString(),
          msg: msg || "",
          status: "completed",
        };
        setState((s) => ({
          ...s,
          balance: Number((s.balance - tx.amount - fee).toFixed(2)),
          transactions: [tx, ...s.transactions],
        }));
        return tx;
      },
      requestWithdrawal: ({ pixKey, amount }) => {
        const wd: Withdrawal = {
          id: "WD-" + genId(6),
          pixKey,
          amount: Number(amount),
          status: "pending",
          at: new Date().toISOString(),
        };
        setState((s) => ({
          ...s,
          balance: Number((s.balance - wd.amount).toFixed(2)),
          withdrawals: [wd, ...s.withdrawals],
        }));
        return wd;
      },
      deleteAccount: () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        reset();
        setState((s) => ({ ...s, authed: false, onboarded: false }));
      },
    };
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({ ...state, actions }),
    [state, actions],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useQuovStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useQuovStore must be used within QuovStoreProvider");
  return ctx;
}

export function useQuovActions(): StoreActions {
  return useQuovStore().actions;
}

export const useQuovUser = () => useQuovStore().user;
export const useQuovBalance = () => useQuovStore().balance;
