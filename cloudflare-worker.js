// 自前プロキシ（Cloudflare Worker）
// 使い方: Cloudflare ダッシュボード → Workers → 新規作成 → このコードを貼ってデプロイ。
// URLビューアの設定に https://<worker名>.<アカウント>.workers.dev/?url={url} を保存する。
// 注意: 誰でも使える公開プロキシになる。気になる場合は下の ALLOW を自分のPagesドメインに絞る。
const ALLOW = "*"; // 例: "https://al1scut.github.io"

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = url.searchParams.get("url");
    if (!target) return new Response("?url= が必要", { status: 400 });
    let t;
    try { t = new URL(target); } catch { return new Response("URLが不正", { status: 400 }); }
    if (!/^https?:$/.test(t.protocol)) return new Response("http/httpsのみ", { status: 400 });

    const res = await fetch(t.href, {
      headers: {
        "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0",
        "Accept": request.headers.get("Accept") || "*/*",
        "Accept-Language": request.headers.get("Accept-Language") || "ja,en;q=0.8",
      },
      redirect: "follow",
    });
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", ALLOW);
    headers.delete("X-Frame-Options");
    headers.delete("Content-Security-Policy");
    headers.delete("Content-Encoding");
    headers.delete("Content-Length");
    return new Response(res.body, { status: res.status, headers });
  },
};
