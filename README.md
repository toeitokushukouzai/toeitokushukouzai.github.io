# www.toeitokushukouzai.com

東栄特殊鋼材株式会社のウェブサイトです。[Next.js](https://nextjs.org/) で構築されています。

## 技術スタック

- **フレームワーク**: Next.js 13.4.5
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **パッケージマネージャー**: Yarn

## 初期設定

### 必要な環境

- Node.js 18.x 以上
- Yarn

### インストール手順

1. リポジトリをクローンします：

```bash
git clone git@github.com:toeitokushukouzai/toeitokushukouzai.github.io.git
cd www.toeitokushukouzai.com
```

2. 依存パッケージをインストールします：

```bash
yarn install
```

## デバッグ（開発サーバーの起動）

開発サーバーを起動するには、以下のコマンドを実行します：

```bash
yarn dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、サイトが表示されます。

ファイルを編集すると、ページは自動的に更新されます。

### その他のコマンド

| コマンド             | 説明                       |
| -------------------- | -------------------------- |
| `yarn dev`           | 開発サーバーを起動         |
| `yarn build`         | 本番用ビルドを作成         |
| `yarn start`         | 本番サーバーを起動         |
| `yarn lint`          | ESLint でコードをチェック  |
| `yarn sitemap`       | サイトマップを生成         |
| `yarn build:sitemap` | サイトマップ生成後にビルド |

## デプロイ

本プロジェクトは **GitHub Actions** を使用して自動デプロイを行っています。

### デプロイの流れ

1. **ブランチを作成**: `main` ブランチから新しいブランチを作成して作業します

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **変更をコミット**: 変更内容をコミットします

   ```bash
   git add .
   git commit -m "変更内容の説明"
   ```

3. **GitHub にプッシュ**: 変更をリモートリポジトリにプッシュします

   ```bash
   git push origin feature/your-feature-name
   ```

4. **Pull Request を作成**: GitHub 上で Pull Request（PR）を作成します

5. **レビュー＆マージ**: PR がレビューされ、`main` ブランチにマージされると、GitHub Actions が自動的にデプロイを実行します

### 注意事項

- `main` ブランチへの直接プッシュは避けてください
- デプロイ前に `yarn build` でビルドエラーがないことを確認してください
- PR を作成する前に `yarn lint` でコードをチェックしてください

## プロジェクト構成

```
src/
├── app/           # アプリケーション設定（レイアウト、グローバルCSS）
├── components/    # 再利用可能なコンポーネント
├── data/          # データファイル（製品情報など）
└── pages/         # ページコンポーネント
    ├── about/     # 会社概要
    ├── access/    # アクセス
    ├── contact/   # お問い合わせ
    └── product/   # 製品情報
```

## 参考リンク

- [Next.js ドキュメント](https://nextjs.org/docs) - Next.js の機能や API について
- [Next.js チュートリアル](https://nextjs.org/learn) - インタラクティブな Next.js チュートリアル
- [Tailwind CSS ドキュメント](https://tailwindcss.com/docs) - Tailwind CSS の使い方
