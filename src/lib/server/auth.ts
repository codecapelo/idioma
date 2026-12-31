import "server-only";
import { createNeonAuth } from "@neon/auth/next/server";

type Auth = ReturnType<typeof createNeonAuth>;

const { NEON_AUTH_BASE_URL, NEON_AUTH_COOKIE_SECRET, DATABASE_URL } = process.env;

/** Sem estas variáveis o app roda igual, só que sem contas. */
export const accountsEnabled = Boolean(
  NEON_AUTH_BASE_URL && NEON_AUTH_COOKIE_SECRET && DATABASE_URL,
);

let instance: Auth | null = null;

export function getAuth(): Auth | null {
  if (!NEON_AUTH_BASE_URL || !NEON_AUTH_COOKIE_SECRET) return null;
  instance ??= createNeonAuth({
    baseUrl: NEON_AUTH_BASE_URL,
    cookies: { secret: NEON_AUTH_COOKIE_SECRET },
  });
  return instance;
}
