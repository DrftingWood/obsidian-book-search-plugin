import { App, MarkdownView } from 'obsidian';

export class CursorJumper {
  constructor(private app: App) {}

  async jumpToNextCursorLocation(): Promise<void> {
    const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!activeView) {
      return;
    }
    const editor = activeView.editor;
    editor.focus();
    const lastLine = editor.lastLine();
    const lastCh = editor.getLine(lastLine).length;
    editor.setCursor(lastLine, lastCh);
  }
}
