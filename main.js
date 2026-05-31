var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => VoiceTextFormatterPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
function removeSpacesFromLine(line) {
  const headingMatch = line.match(/^(#{1,6} )(.*)/);
  if (headingMatch) {
    return headingMatch[1] + headingMatch[2].replace(/ /g, "");
  }
  const checkboxMatch = line.match(/^(\s*[-*+] \[.?\] )(.*)/);
  if (checkboxMatch) {
    return checkboxMatch[1] + checkboxMatch[2].replace(/ /g, "");
  }
  const bulletMatch = line.match(/^(\s*[-*+] )(.*)/);
  if (bulletMatch) {
    return bulletMatch[1] + bulletMatch[2].replace(/ /g, "");
  }
  return line;
}
function getFrontmatterEndLine(lines) {
  if (lines[0] !== "---") return -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === "---") return i;
  }
  return -1;
}
function removeSpacesFromNormalLine(line) {
  if (/^#{1,6} /.test(line)) return line;
  if (/^\s*[-*+] \[.?\] /.test(line)) return line;
  if (/^\s*[-*+] /.test(line)) return line;
  return line.replace(/ /g, "");
}
var VoiceTextFormatterPlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.addCommand({
      id: "remove-spaces-in-headings-bullets",
      name: "Remove spaces in headings, bullets, and checkboxes",
      callback: async () => {
        const activeFile = this.app.workspace.getActiveFile();
        if (!activeFile) {
          new import_obsidian.Notice("\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u30D5\u30A1\u30A4\u30EB\u304C\u3042\u308A\u307E\u305B\u3093");
          return;
        }
        const content = await this.app.vault.read(activeFile);
        const newContent = content.split("\n").map(removeSpacesFromLine).join("\n");
        if (content === newContent) {
          new import_obsidian.Notice("\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F");
          return;
        }
        await this.app.vault.modify(activeFile, newContent);
        new import_obsidian.Notice("\u534A\u89D2\u30B9\u30DA\u30FC\u30B9\u3092\u524A\u9664\u3057\u307E\u3057\u305F");
      }
    });
    this.addCommand({
      id: "remove-spaces-in-normal-lines",
      name: "Remove spaces in normal lines",
      callback: async () => {
        const activeFile = this.app.workspace.getActiveFile();
        if (!activeFile) {
          new import_obsidian.Notice("\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u30D5\u30A1\u30A4\u30EB\u304C\u3042\u308A\u307E\u305B\u3093");
          return;
        }
        const content = await this.app.vault.read(activeFile);
        const lines = content.split("\n");
        const fmEnd = getFrontmatterEndLine(lines);
        const newContent = lines.map((line, i) => i <= fmEnd ? line : removeSpacesFromNormalLine(line)).join("\n");
        if (content === newContent) {
          new import_obsidian.Notice("\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F");
          return;
        }
        await this.app.vault.modify(activeFile, newContent);
        new import_obsidian.Notice("\u534A\u89D2\u30B9\u30DA\u30FC\u30B9\u3092\u524A\u9664\u3057\u307E\u3057\u305F");
      }
    });
    this.addCommand({
      id: "remove-spaces-selection",
      name: "Remove spaces (current line or selection)",
      editorCallback: (editor) => {
        const selection = editor.getSelection();
        if (selection) {
          const newText = selection.split("\n").map(removeSpacesFromLine).join("\n");
          if (selection === newText) {
            new import_obsidian.Notice("\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F");
            return;
          }
          editor.replaceSelection(newText);
        } else {
          const cursor = editor.getCursor();
          const line = editor.getLine(cursor.line);
          const newLine = removeSpacesFromLine(line);
          if (line === newLine) {
            new import_obsidian.Notice("\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F");
            return;
          }
          editor.setLine(cursor.line, newLine);
        }
        new import_obsidian.Notice("\u534A\u89D2\u30B9\u30DA\u30FC\u30B9\u3092\u524A\u9664\u3057\u307E\u3057\u305F");
      }
    });
  }
};
