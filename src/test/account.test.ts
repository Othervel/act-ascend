import { expect, it, vi } from "vitest";
import { exportMyData } from "@/lib/account";

const rows: Record<string, unknown[]> = { profiles: [{ id: "me" }], feedback: [{ id: "f", message: "Nice site" }], attempts: [{ id: "a" }] };
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: (t: string) => {
      const q = { select: () => q, eq: () => q, order: () => q, range: async () => ({ data: rows[t] ?? [], error: null }), maybeSingle: async () => ({ data: rows[t]?.[0] ?? null, error: null }) };
      return q;
    },
  },
}));

it("puts everything a student has sent us in the download, feedback included", async () => {
  expect(await exportMyData("me")).toMatchObject({ profile: { id: "me" }, feedback: [{ id: "f", message: "Nice site" }], attempts: [{ id: "a" }], bookmarks: [] });
});
