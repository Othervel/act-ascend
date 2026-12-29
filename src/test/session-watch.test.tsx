import { act, renderHook } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { beforeEach, expect, it, vi } from "vitest";
import { useSessionWatch } from "@/hooks/use-session-watch";

const auth = vi.hoisted(() => ({ tell: (_e: string, _s: { user: { id: string } } | null) => {} }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { onAuthStateChange: (cb: typeof auth.tell) => { auth.tell = cb; return { data: { subscription: { unsubscribe() {} } } }; } } },
}));

const as = (id: string | null) => act(() => auth.tell("x", id ? { user: { id } } : null));
let qc: QueryClient;
beforeEach(() => { qc = new QueryClient(); renderHook(() => useSessionWatch(qc)); });

it("empties the cache for the next student", () => {
  as("a");
  qc.setQueryData(["talk", "me"], { nickname: "Fox" });
  as("a"); // a refreshed session
  expect(qc.getQueryData(["talk", "me"])).toBeDefined();
  as(null);
  as("b");
  expect(qc.getQueryData(["talk", "me"])).toBeUndefined();
});
it("drops what loaded with nobody signed in", () => {
  as(null);
  qc.setQueryData(["talk", "me"], null);
  as("a");
  expect(qc.getQueryData(["talk", "me"])).toBeUndefined();
});
