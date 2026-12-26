import { useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Forgets everything loaded for one student as soon as someone else, or nobody, is signed in. Supabase reports every way that
 * happens here: the Sign out button, a session that ran out, a deleted account and another tab.
 */
export function useSessionWatch(queryClient: QueryClient) {
  const router = useRouter();
  useEffect(() => {
    // Email links can land on the home page. The pages that handle them live elsewhere.
    const { pathname, hash } = window.location;
    if (pathname === "/" && /[#&](access_token|error_code)=/.test(hash)) {
      window.location.replace((/type=recovery/.test(hash) ? "/reset-password" : "/auth") + hash);
      return;
    }
    let last: string | null | undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const id = session?.user.id ?? null;
      if (last !== undefined && id !== last) {
        queryClient.clear();
        if (last && id) void router.invalidate(); // Swapped in another tab: this one reloads its page for the new student.
      }
      last = id;
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);
}
