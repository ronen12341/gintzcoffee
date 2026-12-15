import { NextRequest } from "next/server";

/**
 * Same-origin pass-through for Kedma product photos (CloudFront). The colour
 * picker normalises photo framing on a canvas, which needs same-origin pixels.
 * Only the supplier's photo path is allowed.
 */
const ALLOWED_PREFIX = "https://d3m9l0v76dty0.cloudfront.net/system/photos/";

export async function GET(req: NextRequest) {
  const u = req.nextUrl.searchParams.get("u") ?? "";
  if (!u.startsWith(ALLOWED_PREFIX) || u.includes("..")) {
    return new Response("bad url", { status: 400 });
  }
  const upstream = await fetch(u, { cache: "force-cache" });
  if (!upstream.ok) return new Response("upstream error", { status: 502 });
  return new Response(await upstream.arrayBuffer(), {
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
