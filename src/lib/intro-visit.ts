export const INTRO_SEEN_KEY = "act-ascend:welcome-seen:v1";

type VisitStorage = Pick<Storage, "getItem" | "setItem">;

/** Getters keep browser storage access out of SSR and catch denied access too. */
export function createIntroVisitTracker() {
  let seenInSession = false;
  return (getLocal: () => VisitStorage, getSession: () => VisitStorage): boolean => {
    if (seenInSession) return false;
    for (const getStorage of [getLocal, getSession]) {
      try {
        const storage = getStorage();
        const seen = storage.getItem(INTRO_SEEN_KEY) === "true";
        if (!seen) storage.setItem(INTRO_SEEN_KEY, "true");
        seenInSession = true;
        return !seen;
      } catch {
        // Try session storage, then use this tab's in-memory fallback.
      }
    }
    seenInSession = true;
    return true;
  };
}

export const shouldShowIntro = createIntroVisitTracker();