/** Validade do código no Neon Auth. */
export const CODE_MS = 5 * 60 * 1000;

const KEY = "codigo-enviado";

export type PendingCode = { email: string; at: number };

/** Só aceita um pedido que ainda vale; o resto é tratado como se não existisse. */
export function parsePendingCode(raw: string | null, now: number): PendingCode | null {
  try {
    const data = JSON.parse(raw ?? "null");
    if (typeof data?.email !== "string" || typeof data.at !== "number") return null;
    const age = now - data.at;
    return age >= 0 && age < CODE_MS ? { email: data.email, at: data.at } : null;
  } catch {
    return null;
  }
}

/** Lembra para onde o código foi, para a página poder ser fechada enquanto ele chega. */
export function loadPendingCode(): PendingCode | null {
  try {
    const pending = parsePendingCode(localStorage.getItem(KEY), Date.now());
    if (!pending) localStorage.removeItem(KEY);
    return pending;
  } catch {
    return null;
  }
}

export function savePendingCode(pending: PendingCode | null) {
  try {
    if (pending) localStorage.setItem(KEY, JSON.stringify(pending));
    else localStorage.removeItem(KEY);
  } catch {
    // Armazenamento bloqueado: a etapa vale só enquanto a página estiver aberta.
  }
}
