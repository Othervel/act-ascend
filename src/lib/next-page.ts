const KEY = "act-ascend:next-page";

/** The page a signed-out student asked for, kept in this tab so Google sign-in, which leaves the site, comes back to it too. */
export function rememberPage(href: string) {
  try { sessionStorage.setItem(KEY, href); } catch { /* They land on the dashboard. */ }
}
export function takeNextPage() {
  let page: string | null = null;
  try { page = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch { /* Same. */ }
  return page && /^\/(?![/\\])/.test(page) ? page : "/dashboard";
}
