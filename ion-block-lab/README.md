# イオンブロック・ラボ

陽イオンと陰イオンのブロックを「価数＝幅」で組み合わせ、組成式と物質名を学ぶWebアプリ。
中学校理科（イオン結合性の物質）向け。iPad横画面での利用を主に想定。

## 開発

```bash
npm install
npm run dev        # http://localhost:5173 で起動
npm run build      # GAS 用ビルド（gas/index.html を生成）
npm run push       # ビルドして GAS へアップロード（clasp）
```

GAS へのデプロイ手順はリポジトリ直下の README.md を参照してください。

## 調整しやすい設定値（src/App.jsx）

- `TA_SET` … タイムアタックの出題構成（★1/★2/★3の問題数）
- `TA_MISS_LIMIT` … 記録対象外となるミス数
- `gradeForSeconds()` … SS/S/A/B/C のタイム閾値
- `QUIZ` … 出題リスト（イオンの組と難易度）
- `FACTS` … 結合成功時に表示する豆知識
- `MAX_BLOCKS` … 1種類のイオンにつき置けるブロックの上限
- `ELEMENTS` … 電荷クイズの元素データ（ans の値は授業での扱いに合わせて変更可）
- `gradeForChargeSeconds()` … 電荷クイズのタイム閾値
- `TA_CELEB_MS` / `CHARGE_CELEB_MS` … 正解表示の時間（この間タイムは停止）
- ベスト記録は localStorage（キー: `ionblock_best_v1` / `ionblock_charge_best_v1`）に端末ローカルで保存
