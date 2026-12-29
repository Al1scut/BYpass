# URLビューア（GitHub Pages用）

iframe埋め込み禁止（X-Frame-Options / CSP）やCORSで普通は埋め込めないサイトを、
公開プロキシ経由で取得・書き換えて表示する単体ページ。GitHub Pagesだけで動く。

## 置き方（どちらか）

### A. 新しいリポジトリを作る
1. 公開リポジトリを新規作成（例: `url-viewer`）
2. `index.html` と `.nojekyll` をアップロード
3. Settings → Pages → Branch: `main` / `(root)` → Save
4. `https://al1scut.github.io/url-viewer/` で開ける

### B. 既存の muse-remote に同居させる
1. `muse-remote` リポジトリに `viewer` フォルダを作り、その中に `index.html` を置く
2. `https://al1scut.github.io/muse-remote/viewer/` で開ける（Pages設定は既存のまま）

## 使い方

- URLを貼って「開く」。`?u=https://example.com` の形で直接開くこともできる（共有リンクボタンあり）
- リンクを踏むとビューアの中で遷移する。戻る／進む／再読み込みあり
- 方式の切り替え:
  - **自動（プロキシ経由）**: CodeTabs / AllOrigins / cors.lol / corsproxy.io / cors.workers を同時試行し、最初に成功したもので表示。失敗したら自動でリーダーへ
  - **リーダー**: r.jina.ai 経由で本文だけ抽出表示。JS必須サイトや重いサイトに強い
  - **翻訳経由**: Google翻訳プロキシ（translate.goog）経由。フィルタ回避に効くことがある
  - **Wayback**: web.archive.org の保存版
  - **直接iframe**: 素の埋め込み（禁止サイトは真っ白）
  - **ソース表示**: 取得したHTMLをそのまま文字で表示
- 「スクリプト有効」を付けると取得先のJSも動く（SPA向け）。既定OFFの方が安定する

## 限界（正直に）

- GitHub Pagesは静的ホスティングなので、取得は公開プロキシ任せ。プロキシが落ちている／制限中だと開けないことがある
- ログイン必須・有料会員・DRM・Cloudflare等のbot判定が強いサイトは開けないことが多い
- POST送信（ログイン・投稿等）はできない。検索フォーム等のGET遷移はできる
- 公開プロキシ経由では、開いたURLがプロキシ運営者に見える。ログイン情報は入力しないこと

## 安定させたい場合：自分のプロキシ（Cloudflare Worker・無料枠）

同梱の `cloudflare-worker.js` を Cloudflare Workers にデプロイすると、
自分のプロキシとして使える。ページの「設定」に
`https://<worker名>.<アカウント>.workers.dev/?url={url}` を保存すれば最優先で使われる。
