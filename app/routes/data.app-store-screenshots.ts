import { data } from "react-router";

import type { Route } from "./+types/data.app-store-screenshots";
import { loadCategory } from "~/lib/store-gallery.server";

// One category of the gallery as JSON. The screenshot report reads it.
export async function loader({ params }: Route.LoaderArgs) {
  const category = await loadCategory(params.category);
  if (!category) throw data("Not found", { status: 404 });
  return Response.json(category, { headers: { "Cache-Control": "public, max-age=3600" } });
}
