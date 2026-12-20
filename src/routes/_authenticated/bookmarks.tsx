import { createFileRoute, redirect } from "@tanstack/react-router";

/** Bookmarks now live in the Review Center; old links land on its Saved list. */
export const Route = createFileRoute("/_authenticated/bookmarks")({
  beforeLoad: () => {
    throw redirect({ to: "/review", search: { tab: "saved" }, replace: true });
  },
});
