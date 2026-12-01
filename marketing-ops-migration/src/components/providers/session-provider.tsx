"use client";

import { SessionProvider } from "next-auth/react";

/** refetchInterval: revalida a sessão a cada 60s (além de ao voltar o foco para a
 * aba), para que um usuário desativado por um admin seja derrubado mesmo se ficar
 * parado na mesma tela — ver o callback `jwt` em `src/lib/auth.ts`. */
export function AuthSessionProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider refetchInterval={60}>{children}</SessionProvider>;
}
