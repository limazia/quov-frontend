export function genId(n = 10): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export function genPubKey(): string {
  const chars = "abcdef0123456789";
  let s = "qvk_";
  for (let i = 0; i < 40; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

const ADJ = [
  "silent", "quiet", "hidden", "dim", "soft", "pale", "swift", "calm", "fair",
  "north", "amber", "ember", "still", "clear", "veiled", "mute", "lone",
  "plain", "grey", "shadow",
];
const NOUN = [
  "otter", "heron", "ember", "falcon", "fox", "moss", "fern", "wren", "stone",
  "dune", "lark", "crane", "pine", "hawk", "quill", "rook", "loon", "elm",
  "ibis", "owl",
];

export function genAlias(): string {
  const a = ADJ[Math.floor(Math.random() * ADJ.length)];
  const b = NOUN[Math.floor(Math.random() * NOUN.length)];
  const n = Math.floor(Math.random() * 99);
  return `${a}-${b}-${String(n).padStart(2, "0")}`;
}
