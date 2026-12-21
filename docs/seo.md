# SEO and search visibility

## Public pages and what each one targets

| Page | Search intent it answers |
| --- | --- |
| `/` | "free ACT prep", "ACT practice", brand searches |
| `/faq` | Question searches: "what is a good ACT score", "how is the ACT scored", "how many times can you take the ACT", "how to improve ACT English/Math/Reading/Science score", "what formulas to memorize for the ACT" |
| `/act-math-formulas` | "ACT math formulas", "ACT formula sheet", "formulas to memorize for ACT" |
| `/act-grammar-rules` | "ACT grammar rules", "ACT English rules", "ACT punctuation rules" |
| `/act-practice-questions/{math,english,reading,science}` | "ACT Math practice questions", "ACT English practice", "free ACT practice questions with answers" |
| `/act-study-plan` | "ACT study plan", "ACT study schedule", "how to study for the ACT in a month", "8 week ACT study plan" |
| `/schools` | "free ACT prep for schools", counselor searches |

Everything behind sign-in is blocked in `public/robots.txt`: it holds nothing for search and redirects to `/auth`.

## Where the FAQ questions came from

Questions follow what students actually search for and ask on forums, not guesses: Google suggestions and People Also Ask for "ACT ..." queries, r/ACT threads (pacing on Reading, error logs, retakes), and the most-covered topics on prep sites (PrepScholar, Magoosh, Kaplan, UWorld, Princeton Review). Test facts come from act.org:

- Enhanced ACT design, timing and question counts: https://www.act.org/content/act/en/products-and-services/the-act/test-changes/enhancements.html
- Composite is the average of English, Math and Reading; Science is optional and reported separately: https://www.act.org/content/dam/act/unsecured/documents/R2519-Design-Framework-for-the-ACT-Enhancements-2026-02.pdf
- No retest limit, superscoring: https://www.act.org/content/act/en/students-and-parents/high-school-success/testing-advice-for-the-act/reasons-to-retest.html

Re-check the answers in the "ACT basics" group of `src/content/faq.ts` whenever ACT changes the test.

## Structured data

- `/`: `WebSite` and `Organization`.
- `/faq`, `/act-math-formulas`, `/act-grammar-rules`, `/act-practice-questions/*`: `BreadcrumbList` (helper in `src/lib/seo.ts`).
- No `FAQPage` markup: Google shows FAQ rich results only for well-known government and health sites, so it would add nothing here.

## Internal linking

- The home page footer and the shared site footer link to the FAQ and both guides.
- Each subject group in the FAQ links to that subject's practice questions; the schedule answer links to the study plan.
- FAQ answers link to the guide that goes deeper (grammar rules, formulas) or to sign-up when the answer is a feature of the app (diagnostic, study plan).
- Both guides link back to the matching FAQ answer and to sign-up.

## Google Search Console setup (manual, needs the domain owner)

Status: the Domain property is verified (the TXT record is in Cloudflare) and `sitemap.xml` is submitted, with 8 pages discovered on December 21, 2026. Resubmit it so Google picks up the pages added since: 13 URLs in all.

1. Go to https://search.google.com/search-console and click **Add property**.
2. Choose **Domain** and enter `myactascend.com`.
3. Google shows a TXT record. In Cloudflare, open the myactascend.com zone, go to **DNS → Records → Add record**, choose type **TXT**, set name `@`, paste the value, and save.
4. Back in Search Console, click **Verify**. DNS can take a few minutes.
5. Open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
6. Open **URL inspection**, paste `https://myactascend.com/faq`, and click **Request indexing**. Repeat for `/act-math-formulas` and `/act-grammar-rules`.
7. After 1–2 weeks, check **Pages** for indexing errors and **Performance** for queries, impressions, clicks and click-through rate. Pages with many impressions but a low click-through rate need a better title or description.

Bing: https://www.bing.com/webmasters has an **Import from Google Search Console** option, which reuses the steps above.

## Done

- `/faq` with 37 questions in 7 groups: search, accordions, topic jump links, links into the site, server-rendered so Google sees every answer.
- `/act-math-formulas` and `/act-grammar-rules` public guides, built from the same data as the in-app study tools so they never drift apart.
- Titles, descriptions, canonicals and Open Graph tags on every new page; one `h1` per page with `h2`/`h3` beneath it.
- `Organization` schema on the home page and `BreadcrumbList` schema on the new pages.
- `robots.txt` blocks the signed-in app pages; `sitemap.xml` lists the new pages with `lastmod` dates.
- `/act-practice-questions/{math,english,reading,science}`: a public sample from practice set 1 (10 Math questions, or the first passage with all its questions), each with a reveal for the step-by-step explanation. The diagnostics stay private so they still measure students fairly. Unknown subjects return a 404.
- Checked at phone and desktop widths: no sideways scroll, no console errors, and search works, including the no-results message.

- `/act-study-plan`: 4, 8 and 12-week plans, a sample week, a mistake log and a test-day checklist.
- Independent audit of all 13 public pages (December 21, 2026): status codes, metadata, structured data, links and hash targets, FAQ behavior, accuracy, duplicates and page weight. Its defects are fixed: linked FAQ answers now open, blank and plural searches work, two wrong ACT facts are corrected, the optional Writing test is mentioned and passage figures have alt text.

## Still to do

- Resubmit `sitemap.xml` in Search Console (needs the owner's login).
- Guides for ACT Reading and ACT Science strategies, only if they can say more than the FAQ already does.
- Once Search Console has 4–6 weeks of data, rewrite titles for pages with high impressions and low clicks.
