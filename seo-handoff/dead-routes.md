# Dead routes — assessment

Low priority. Four route directories are unreachable because a redirect rule
shadows them: Next.js evaluates `redirects()` before filesystem routing, so the
page file never runs.

| Route file | Shadowed by | Safe to delete? |
| --- | --- | --- |
| `src/app/product-01/page.tsx` | `/product-01` → `/products` | **Yes** |
| `src/app/product-03/page.tsx` | `/product-03` → `/products` | **Yes** |
| `src/app/product-04/page.tsx` | `/product-04` → `/products` | **Yes** |
| `src/app/terms-&-conditions/page.tsx` | `/terms-&-conditions` → `/terms-and-conditions` | **No — see below** |

## The three product-NN pages: delete them

Deleting these does not touch the redirects, and the redirects do not depend on
the files existing. The proof is already in the repo: `next.config.ts` carries a
`/product-02` → `/products` rule and there has never been a `product-02`
directory. That rule works fine. So will the other three once their directories
are gone.

Keep all four redirect rules. They absorb historical and external links, which
is their only job.

About 17 KB of unreachable page code, three directories, no behaviour change.

## `src/app/terms-&-conditions/`: do NOT delete it

This one looks identical to the others and is not. `src/app/terms-and-conditions/page.tsx`
is a single line:

```ts
export { default, metadata } from "../terms-&-conditions/page";
```

The real page — 23 KB, 23 sections — lives in the `&` directory. The live,
indexed, sitemapped `/terms-and-conditions` page is rendered from it by
re-export. Deleting the `&` directory breaks the build and takes out a live page.

It also now holds the `rel="canonical"` added in this pass, which both routes
emit.

### If you want it cleaned up properly

Worth doing — a directory with a raw `&` in its name is the kind of thing that
causes trouble later, and it is why `/terms-&-conditions` was indexed as a
separate URL in the first place.

1. Move the full contents of `src/app/terms-&-conditions/page.tsx` into
   `src/app/terms-and-conditions/page.tsx`, replacing the one-line re-export.
   The `alternates: { canonical: "/terms-and-conditions" }` entry moves with it
   and stays correct — it is already pointing at the hyphenated URL.
2. Delete the `src/app/terms-&-conditions/` directory.
3. **Keep** the `/terms-&-conditions` and `/terms-%26-conditions` redirect
   rules. Google has the raw-`&` URL indexed and crawled it on 1 December; the
   redirect is what consolidates it. Removing the rules would turn that URL into
   a 404.
4. After deploy, confirm both still work:
   ```
   curl -sSI -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://www.medicos-pharma.com/terms-&-conditions"
   curl -sSI -o /dev/null -w "%{http_code}\n" https://www.medicos-pharma.com/terms-and-conditions
   ```
   Expect `308 …/terms-and-conditions` and `200`.

This is a refactor with a live page on the other end of it, so it wants its own
small change rather than riding along with the SEO deploy.

## Not dead, for the record

`src/app/not-found.tsx` is reached by every 404 and must stay. Worth a look
separately: `/products/<unknown-slug>` renders it with no `<h1>` and about
18.9 KB of shell — a 404 page with no visible content. Not an indexing problem,
but poor for anyone who lands on a dead product link from outside.
