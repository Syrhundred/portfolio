import { notFound } from "next/navigation";

/**
 * Catches every URL that matches no other route, so unknown paths get the
 * localized 404 from `[lang]/not-found.tsx` inside the site layout instead of
 * Next's bare default page. (The proxy rewrites unprefixed paths to `/en/…`,
 * so everything lands under `[lang]`.)
 *
 * Awaiting `params` outside any <Suspense>, plus `ensureStatic`, makes the
 * request wait for the full render: the visitor gets a server-rendered 404
 * with a 404 status rather than an empty App Shell that resolves on the client.
 */
export function generateStaticParams() {
  // Cache Components needs at least one param; this one is a 404 like any other.
  return [{ missing: ["404"] }];
}

export const ensureStatic = "navigation";

// It only ever throws, so there is nothing for instant navigation to validate.
export const instant = false;

export default async function Missing({
  params,
}: PageProps<"/[lang]/[...missing]">) {
  await params;
  notFound();
}
