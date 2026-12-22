import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type TalkKind = "solved" | "stuck" | "reply";
export type FeedSort = "new" | "helpful" | "unanswered";
export type TalkMe = { nickname: string | null; approved: boolean; banned: boolean; helped: number };
/** Different people who have to say you helped before the Helper badge. Migration 0009 uses the same number. */
export const HELPER_AT = 10;
export const KIND_LABEL = { solved: "How I solved it", stuck: "I'm stuck" } as const;

/** Null until migration 0009 is applied; everything about ACT Talk stays hidden while it is. */
export const talkMeQuery = queryOptions({
  queryKey: ["talk", "me"],
  queryFn: async () => {
    const { data, error } = await supabase.rpc("talk_me");
    return error ? null : (data as TalkMe | null);
  },
  retry: false,
  staleTime: 5 * 60_000,
});
export const useTalkMe = () => useQuery(talkMeQuery).data ?? null;

export const talkThreadQuery = (questionId: string) =>
  queryOptions({
    queryKey: ["talk", "thread", questionId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("talk_thread", { q: questionId });
      if (error) throw error;
      return data ?? [];
    },
  });

export const talkFeedQuery = (sort: FeedSort) =>
  queryOptions({
    queryKey: ["talk", "feed", sort],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("talk_feed", { sort });
      if (error) throw error;
      return data ?? [];
    },
  });

/** The database words its own refusals for students (code P0001); anything else gets a plain fallback. */
export const talkError = (error: { code?: string; message: string }) => (error.code === "P0001" ? error.message : "That didn't go through. Try again.");
