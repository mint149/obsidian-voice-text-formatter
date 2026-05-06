import { Plugin, Notice, TFile } from "obsidian";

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
        const newContent = content
          .split("\n")
          .map(removeSpacesFromNormalLine)
          .join("\n");

        if (content === newContent) {
          new Notice("変更はありませんでした");
          return;
        }

        await this.app.vault.modify(activeFile, newContent);
        new Notice("半角スペースを削除しました");
      },
    });
  }
}
