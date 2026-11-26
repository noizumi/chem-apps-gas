# chem-apps-gas

理科（化学分野）の学習アプリ 3 本を **Google Apps Script（GAS）のウェブアプリ** として配信するためのリポジトリです。
元は Cloudflare Pages / GitHub Pages で公開していたものを GAS 向けに移植しました（元のリポジトリは変更していません）。

| フォルダ | アプリ | 元リポジトリ |
| --- | --- | --- |
| `chemical-equation/` | 化学反応式マスター | noizumi/chemical-equation |
| `element-quiz/` | 元素記号クイズ | noizumi/element-quiz（`app/`） |
| `ion-block-lab/` | イオンブロック・ラボ | noizumi/ion-block-lab |

GAS 側では **アプリごとに別の GAS プロジェクト（別 URL）** になります。

## しくみ

```
<アプリ>/
├ src/              … アプリ本体（React）。修正はここで行う
├ index.html        … ビルドの入口
├ vite.config.js    … JS・CSS・画像をすべて 1 つの HTML に埋め込む設定
├ .clasp.json       … どの GAS プロジェクトに送るか（スクリプト ID）
└ gas/              … GAS にアップロードされるファイル一式
   ├ Code.gs        … doGet() で index.html を返すだけ
   ├ appsscript.json … 公開範囲などの設定
   └ index.html     … npm run build で生成（直接編集しない）
```

`gas/index.html` はビルド済みのものをコミットしてあるので、Node.js がない環境でも
GAS エディタに貼り付けて使えます（下の「方法B」）。

## 初回セットアップ（アプリごとに 1 回）

### 1. GAS プロジェクトを作る

1. <https://script.google.com/> で「新しいプロジェクト」を作り、名前をアプリ名にする
2. 左の「⚙ プロジェクトの設定」→「スクリプト ID」をコピー
3. そのアプリのフォルダの `.clasp.json` の `scriptId` に貼り付ける

### 2. clasp の準備（PC で 1 回だけ）

1. <https://script.google.com/home/usersettings> で「Google Apps Script API」をオンにする
2. Node.js 20 以上を入れた PC で、アプリのフォルダに入って依存関係を入れ、ログインする

```bash
cd chemical-equation
npm install
npx clasp login
```

## 更新・デプロイ

### 方法A：clasp でアップロード（おすすめ）

```bash
npm run push
```

ビルドして `gas/` の 3 ファイルを GAS プロジェクトへ上書きアップロードします。
（`npm run open` で GAS エディタが開きます）

### 方法B：GAS エディタに手で貼り付け

1. GAS エディタで「＋」→「HTML」で `index` という名前のファイルを作る
2. `gas/index.html` の中身を全部貼り付けて保存
3. `コード.gs` を `gas/Code.gs` の中身に置き換える
4. 「⚙ プロジェクトの設定」で「appsscript.json マニフェスト ファイルをエディタで表示する」をオンにし、`gas/appsscript.json` の中身に置き換える

### ウェブアプリとして公開する（初回）

GAS エディタ右上の「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」：

| 項目 | 設定 |
| --- | --- |
| 次のユーザーとして実行 | 自分 |
| アクセスできるユーザー | 学校のドメイン内の全員（`appsscript.json` の `DOMAIN`） |

表示される `https://script.google.com/a/macros/.../exec` の URL を生徒に配布します。

### 2 回目以降の更新

アップロードしただけでは公開中の URL は更新されません。
「デプロイ」→「デプロイを管理」→ 鉛筆アイコン → バージョン「新しいバージョン」→「デプロイ」とすると、
**同じ URL のまま** 中身が新しくなります。

## GAS 版での違い・注意点

- **ベスト記録（localStorage）**：端末・ブラウザごとの保存はこれまで通りです。ただし URL が変わるため、
  Cloudflare 版で付けた記録は引き継がれません。Safari ではしばらく開かないと消えることがあります。
- **PWA（ホーム画面に追加してアプリ風に起動）** は GAS では使えません。ブックマーク／ホーム画面へのリンクで代用してください。
- **ファビコン**は表示されません（必要なら `Code.gs` で `.setFaviconUrl()` に公開画像の URL を指定）。
- 初回の読み込みは Cloudflare 版より 1〜2 秒遅くなります。元素記号クイズは周期表画像を埋め込んでいるため約 1.4MB です。
- 旧 iPad（iOS 12〜）向けに ES2015 まで変換しています。元の `@vitejs/plugin-legacy` は 1 ファイル化と両立しないため外し、
  必要なポリフィル（`queueMicrotask`）だけ `index.html` に入れています。
