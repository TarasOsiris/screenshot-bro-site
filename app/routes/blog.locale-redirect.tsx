import { redirect } from "react-router";

import type { Route } from "./+types/blog.locale-redirect";
import { canonicalBlogSlug } from "~/config/blog";
import { isLocaleCode } from "~/config/localization";

// Blog posts are written once, in English. Their /{locale}/blog/<slug> URLs
// used to render that same English body under a self-canonical and a 25-way
// hreflang cluster — ~1,500 near-duplicates. They now 301 to the one English
// URL so links and old index entries keep working. The translated /{locale}/blog
// index still lists every post (under its translated title) and links here
// directly. See config/localized-routes.ts.
//
// Also mounted at blog/:slug, which only matches slugs that aren't a post route
// (static routes win): legacy or Medium-style slugs 301 to their post in one
// hop, from both /blog/<x> and /{locale}/blog/<x>. See canonicalBlogSlug.
export function loader({ params, request }: Route.LoaderArgs) {
  const slug = canonicalBlogSlug(params.slug);
  const localized = params.locale !== undefined;
  if (
    !slug ||
    (localized && !isLocaleCode(params.locale)) ||
    (!localized && slug === params.slug)
  ) {
    throw new Response("Not Found", { status: 404 });
  }
  const { search } = new URL(request.url);
  throw redirect(`/blog/${slug}${search}`, 301);
}

export default function BlogLocaleRedirect() {
  return null;
}
