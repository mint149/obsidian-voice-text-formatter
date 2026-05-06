# Voice Text Formatter

Androidの音声入力で挿入される不要な半角スペースを、Markdownノートから一括削除する [Obsidian](https://obsidian.md) プラグインです。
見出し・バレット・チェックボックスのマーカーやインデントはそのまま保持されます。

## 機能

コマンドパレット（`Ctrl+P` / `Cmd+P`）から以下の2つのコマンドを使用できます。

### Remove spaces in headings, bullets, and checkboxes

見出し・バレット・チェックボックスの行から半角スペースを削除します。マーカーやインデントは保持されます。

| 変換前 | 変換後 |
|---|---|
| `# 今日 の 予定` | `# 今日の予定` |
| `- タスク を こなす` | `- タスクをこなす` |
| `  - ネスト した バレット` | `  - ネストしたバレット` |
| `- [ ] チェック ボックス` | `- [ ] チェックボックス` |
| `- [x] 完了 した タスク` | `- [x] 完了したタスク` |

### Remove spaces in normal lines

普通の文章行から半角スペースを削除します。見出し・バレット・チェックボックスの行は変更されません。

| 変換前 | 変換後 |
|---|---|
| `今日 は 良い 天気 です。` | `今日は良い天気です。` |
| `# 見出し は 変更 しない` | `# 見出し は 変更 しない`（変更なし） |

## インストール

### 手動インストール

1. [最新リリース](../../releases/latest) から `main.js` と `manifest.json` をダウンロード
2. vault内の `.obsidian/plugins/voice-text-formatter/` フォルダにコピー
3. **設定 → コミュニティプラグイン** からプラグインを有効化

### ソースからビルド

```bash
git clone https://github.com/mint149/obsidian-voice-text-formatter
cd obsidian-voice-text-formatter
npm install
npm run build
```

ビルド後、`main.js` と `manifest.json` をvaultのプラグインフォルダにコピーしてください。

## ライセンス

MIT
