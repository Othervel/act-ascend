import { SITE_URL } from "@/config/app";

/** BreadcrumbList structured data from Home to the given pages. */
export function breadcrumbs(trail: [name: string, path: string][]) {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}
