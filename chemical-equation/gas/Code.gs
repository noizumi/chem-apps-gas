/**
 * 化学反応式マスター — Google Apps Script ウェブアプリ版
 *
 * index.html は「npm run build」で生成される（JS/CSS/画像をすべて埋め込んだ 1 ファイル）。
 * 直接編集せず、src/ を修正してビルドし直すこと。
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('化学反応式マスター')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
}
