import { useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { landingHref } from "@/lib/auth-errors";
import { supabase } from "@/integrations/supabase/client";

/**
 * Starts every student from an empty cache, so nothing loaded for the last one (or for nobody) shows up. Supabase reports every
 * change of student here, also from another tab. Signing out is handled by the signed-in layout, which clears when it closes.
 */
export function useSessionWatch(queryClient: QueryClient) {
  useEffect(() => {
    // Email links can land on the home page. The pages that handle them live elsewhere.
    const { pathname, hash } = new URL(landingHref() || window.location.href);
    if (pathname === "/" && /[#&](access_token|error_code)=/.test(hash)) {
      window.location.replace((/type=recovery/.test(hash) ? "/reset-password" : "/auth") + hash);
      return;
    }
    let last: string | null | undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const id = session?.user.id ?? null;
      if (last && id && id !== last) window.location.reload(); // Swapped in another tab while this page was open.
      else if (last !== undefined && id && id !== last) queryClient.clear();
      last = id;
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);
}
