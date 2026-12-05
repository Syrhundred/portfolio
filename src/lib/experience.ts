import { cacheLife } from "next/cache";
import { site } from "@/data/site";

/**
 * Whole years since `site.careerStart`. Reading the clock during prerender
 * needs a cache scope under Cache Components; the page stays static and the
 * number is refreshed daily.
 */
export async function yearsOfExperience(): Promise<number> {
  "use cache";
  cacheLife("days");
  const start = new Date(site.careerStart);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  ) {
    years -= 1;
  }
  return Math.max(1, years);
}
