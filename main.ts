import { Plugin, Notice, Editor } from "obsidian";

function removeSpacesFromLine(line: string): string {
  // 見出し: # 〜 ###### のあとの空白1つを保持し、以降のテキストから半角スペースを削除
  const headingMatch = line.match(/^(#{1,6} )(.*)/);
  if (headingMatch) {
    return headingMatch[1] + headingMatch[2].replace(/ /g, "");
  }

  // チェックボックス (バレットより先に判定): インデント + "- [ ] " or "- [x] " など
  const checkboxMatch = line.match(/^(\s*[-*+] \[.?\] )(.*)/);
  if (checkboxMatch) {
    return checkboxMatch[1] + checkboxMatch[2].replace(/ /g, "");
  }

  // バレット: インデント + "- " or "* " or "+ "
  const bulletMatch = line.match(/^(\s*[-*+] )(.*)/);
  if (bulletMatch) {
    return bulletMatch[1] + bulletMatch[2].replace(/ /g, "");
  }

  return line;
}

function getFrontmatterEndLine(lines: string[]): number {
  if (lines[0] !== "---") return -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === "---") return i;
  }
  return -1;
}

function removeSpacesFromNormalLine(line: string): string {
  // 見出し・チェックボックス・バレットはそのまま返す
  if (/^#{1,6} /.test(line)) return line;
  if (/^\s*[-*+] \[.?\] /.test(line)) return line;
  if (/^\s*[-*+] /.test(line)) return line;

  // 普通の文章のみ半角スペースを削除
  return line.replace(/ /g, "");
}

export default class VoiceTextFormatterPlugin extends Plugin {
  async onload() {
    this.addCommand({
      id: "remove-spaces-in-headings-bullets",
      name: "Remove spaces in headings, bullets, and checkboxes",
      callback: async () => {
        const activeFile = this.app.workspace.getActiveFile();
        if (!activeFile) {
          new Notice("アクティブなファイルがありません");
          return;
        }

        const content = await this.app.vault.read(activeFile);
        const newContent = content
          .split("\n")
          .map(removeSpacesFromLine)
          .join("\n");

        if (content === newContent) {
          new Notice("変更はありませんでした");
          return;
        }

        await this.app.vault.modify(activeFile, newContent);
        new Notice("半角スペースを削除しました");
      },
    });

    this.addCommand({
      id: "remove-spaces-in-normal-lines",
      name: "Remove spaces in normal lines",
      callback: async () => {
        const activeFile = this.app.workspace.getActiveFile();
        if (!activeFile) {
          new Notice("アクティブなファイルがありません");
          return;
        }

        const content = await this.app.vault.read(activeFile);
        const lines = content.split("\n");
        const fmEnd = getFrontmatterEndLine(lines);
        const newContent = lines
          .map((line, i) => (i <= fmEnd ? line : removeSpacesFromNormalLine(line)))
          .join("\n");

        if (content === newContent) {
          new Notice("変更はありませんでした");
          return;
        }

        await this.app.vault.modify(activeFile, newContent);
        new Notice("半角スペースを削除しました");
      },
    });

    this.addCommand({
      id: "remove-spaces-selection",
      name: "Remove spaces (current line or selection)",
      editorCallback: (editor: Editor) => {
        const selection = editor.getSelection();
        if (selection) {
          const newText = selection.split("\n").map(removeSpacesFromLine).join("\n");
          if (selection === newText) {
            new Notice("変更はありませんでした");
            return;
          }
          editor.replaceSelection(newText);
        } else {
          const cursor = editor.getCursor();
          const line = editor.getLine(cursor.line);
          const newLine = removeSpacesFromLine(line);
          if (line === newLine) {
            new Notice("変更はありませんでした");
            return;
          }
          editor.setLine(cursor.line, newLine);
        }
        new Notice("半角スペースを削除しました");
      },
    });
  }
}
