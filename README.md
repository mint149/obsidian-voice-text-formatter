# Voice Text Formatter

Androidの音声入力で挿入される不要な半角スペースを、Markdownノートから一括削除する [Obsidian](https://obsidian.md) プラグインです。
見出し・バレット・チェックボックスのマーカーやインデントはそのまま保持されます。

---

An [Obsidian](https://obsidian.md) plugin that cleans up unwanted half-width spaces in your Markdown notes — especially useful for text entered via Android voice input, which tends to insert spaces between words in Japanese.

## Features

Two commands are available via the command palette (`Ctrl+P` / `Cmd+P`):

### Remove spaces in headings, bullets, and checkboxes

Removes half-width spaces from the text content of structured Markdown lines while preserving their syntax.

| Before | After |
|---|---|
| `# 今日 の 予定` | `# 今日の予定` |
| `- タスク を こなす` | `- タスクをこなす` |
| `  - ネスト した バレット` | `  - ネストしたバレット` |
| `- [ ] チェック ボックス` | `- [ ] チェックボックス` |
| `- [x] 完了 した タスク` | `- [x] 完了したタスク` |

### Remove spaces in normal lines

Removes half-width spaces from plain text lines. Headings, bullets, and checkboxes are left untouched.

| Before | After |
|---|---|
| `今日 は 良い 天気 です。` | `今日は良い天気です。` |
| `# 見出し は 変更 しない` | `# 見出し は 変更 しない` (unchanged) |

## Installation

### Manual

1. Download `main.js` and `manifest.json` from the [latest release](../../releases/latest).
2. Copy them into your vault at `.obsidian/plugins/voice-text-formatter/`.
3. Enable the plugin in **Settings → Community plugins**.

### Build from source

```bash
git clone https://github.com/hatoo/obsidian-voice-text-formatter
cd obsidian-voice-text-formatter
npm install
npm run build
```

Then copy `main.js` and `manifest.json` to your vault's plugin folder.

## Usage

1. Open a Markdown note.
2. Open the command palette (`Ctrl+P` / `Cmd+P`).
3. Run one of the two commands depending on which lines you want to clean up.

## License

MIT
