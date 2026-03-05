# NAG | 九大福女バスケサークル 公式サイト

v0 で作成したサークルHPです。Instagram: [nag_qufwu](https://www.instagram.com/nag_qufwu/?hl=ja)

## 開発

Node.js をインストールしたうえで:

```bash
pnpm install   # または npm install
pnpm dev       # または npm run dev
```

ブラウザで http://localhost:3000 を開く。

## ビルド（静的サイト）

```bash
pnpm build     # または npm run build
```

`out` フォルダに静的ファイルが出力されます。

## GitHub Pages で公開する

### 方法1: GitHub Actions でビルド＆デプロイ（推奨）

1. このリポジトリを GitHub にプッシュ（例: `oya@sc0ville.com` のアカウントで）
2. リポジトリの **Settings** → **Pages** → Source で **GitHub Actions** を選択
3. 下記のワークフローを `.github/workflows/deploy.yml` として追加してコミット・プッシュ

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out
  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. 数分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

### 方法2: 手動で out を gh-pages にデプロイ

## Netlify で公開する

リポジトリに `netlify.toml` を入れてあるので、Netlify にサイトを追加するだけでデプロイできます。

1. [Netlify](https://www.netlify.com/) にログイン
2. **Add new site** → **Import an existing project** → **GitHub** でこのリポジトリを選択
3. ビルド設定は **自動検出** されます（`netlify.toml` の通り）
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
4. **Deploy site** をクリック

**注意**: リポジトリに `pnpm-lock.yaml` しかない場合、Netlify が pnpm でインストールしようとして失敗することがあります。そのときはローカルで一度 `npm install` を実行して `package-lock.json` をコミットしておくか、Netlify の **Site settings** → **Environment** で **NPM_VERSION** を指定して npm でビルドするようにすると安定します。

### 方法2: 手動で out を gh-pages にデプロイ

```bash
pnpm build
cd out
git init
git add -A
git commit -m "Deploy"
git branch -M main
git remote add origin https://github.com/<ユーザー名>/<リポジトリ名>.git
git push -f origin main
```

その後、Settings → Pages で Branch を `main`、Folder を `/ (root)` に設定（または gh-pages 用に別ブランチを用意する）。

## 技術スタック

- Next.js（App Router）
- Tailwind CSS
- shadcn/ui 系コンポーネント

学生が Copilot 等で編集しやすいよう、コンポーネントごとに内容を分けています。
