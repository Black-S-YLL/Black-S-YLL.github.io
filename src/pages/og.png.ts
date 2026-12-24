import type { APIRoute } from "astro";

// Social previews use the hand-made static image in /public instead of satori.
export const GET: APIRoute = async () => {
  return new Response(null, { status: 404, statusText: "Not found" });
};
