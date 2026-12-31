"use client";

import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { startSync } from "@/lib/sync";

export function CloudSync() {
  const { data } = authClient.useSession();
  const userId = data?.user.id;

  useEffect(() => {
    if (userId) return startSync(userId);
  }, [userId]);

  return null;
}
