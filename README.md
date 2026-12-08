# frontier-apps

合同会社フロンティアエンタテイメントの社内業務システム（スタッフ用画面）の置き場所です。
GitHub Pages で公開され、スタッフはスマホから専用URLを開くだけで使えます。

## 構成
- 画面（このリポジトリ・公開）：HTML/JavaScript のみ
- 処理・保存（非公開）：Google Apps Script（会社アカウントで実行）→ 会社の Google Drive に保存
- 認証：スタッフ専用URLの末尾 `#k=64桁の合言葉`。照合は Apps Script 側でハッシュ値と比較（平文は保存しない）

## フォルダ
- `common/` 共通部品（設定・スタッフ認証・Apps Script 呼び出し）
- `shift/` 週間出勤予定表メーカー（スタッフ用）

## 絶対に置かないもの
- 合言葉・パスワード・APIキー・トークン
- シフト内容・顧客情報・売上などの内部情報

## 新しい業務システムを追加するとき
1. Apps Script 側にスタッフ認証（verify）と処理（doPost）を用意する
2. `common/config.js` の `apis` に公開URLを追加する
3. 新しいフォルダ（例 `reserve/`）に `index.html` を作り、`shift/index.html` と同じ流れで認証してから画面を表示する
