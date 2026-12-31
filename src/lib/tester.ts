import type { User } from "@supabase/supabase-js";

/** Features being tried out show only to accounts given `study_guide: true` in app_metadata. Students can't set that themselves. README says how. */
export const isTester = (user: Pick<User, "app_metadata">) => user.app_metadata?.["study_guide"] === true;
