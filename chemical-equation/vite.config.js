import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// GAS (HtmlService) 版のビルド設定
// - JS / CSS / 画像をすべて 1 つの HTML に埋め込み、gas/index.html として出力する
// - GAS には静的ファイルを置けないため public/ は使わない
// - 旧 iPad (iOS 12〜) 向けに ES2015 まで変換する
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  publicDir: false,
  build: {
    target: "es2015",
    outDir: "gas",
    emptyOutDir: false,
    assetsInlineLimit: 100000000,
  },
});
