// Site temporarily closed to the public (owner request 2026-12-19). Delete this file to reopen.
const PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>方外居 FANGWAI MAISON</title>
<style>
html,body{margin:0;height:100%;background:#fff;color:#2B2722}
body{display:flex;align-items:center;justify-content:center;text-align:center;font-family:"Cormorant Garamond",Georgia,serif;font-weight:300}
h1{font-weight:300;font-size:28px;letter-spacing:.32em;margin:0 0 14px}
p{font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:.24em;color:#6B655B;margin:6px 0}
i{display:block;width:6px;height:6px;background:#9e2b25;margin:0 auto 28px}
</style></head><body><div><i></i><h1>FANGWAI MAISON</h1><p>方外居</p><p>COMING SOON · 敬请期待</p></div></body></html>`;
// Private preview: https://preview.fangwaihome.pages.dev (branch "preview") shows the full site, noindex.
export async function onRequest(ctx) {
  const host = new URL(ctx.request.url).hostname;
  if (host.startsWith("preview.")) {
    const r = await ctx.next();
    const out = new Response(r.body, r);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }
  return new Response(PAGE, { status: 503, headers: {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store",
    "x-robots-tag": "noindex, nofollow",
    "retry-after": "86400" } });
}
