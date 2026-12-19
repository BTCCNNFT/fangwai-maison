// Site open to the public (owner request 2026-12-19 23:05). Preview host stays noindex.
export async function onRequest(ctx) {
  const r = await ctx.next();
  const host = new URL(ctx.request.url).hostname;
  if (host.startsWith("preview.")) {
    const out = new Response(r.body, r);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }
  return r;
}
