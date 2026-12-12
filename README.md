# Markdown Editor PWA

Markdown Editor is a browser-based editor for local `.md` and `.markdown` files, with inline editing and a live source preview. [Open the app on GitHub Pages](https://redteamgit.github.io/Markdown-Editor-PWA/).

For a portable offline copy, download [`dist/index.html`](dist/index.html) and open it in a browser. You can also use **More → Download HTML** from the hosted app. The HTML includes the Markdown parser, styles, and scripts.

## Edit a document

- Open or drop a Markdown file, or choose **Try a sample**. Click or tap a rendered block to edit its Markdown in place. With a keyboard, tab to the block and press **Enter**. You can also select rendered text and press **Enter**. The editor selects the corresponding Markdown when it finds a unique match.
- Choose **Apply**, **Ctrl+Enter**, or **Cmd+Enter** to update the preview. Choose **Cancel** or press **Esc** to discard the inline edit.
- Choose **Source** to edit the full document with formatting controls and a live preview. **Follow cursor** highlights the rendered block you’re editing. On narrow screens, use **Markdown** and **Preview** to switch panes. Choose **Read** to return to the reading view.
- Use **On this page** to jump to headings. The sticky toolbar offers **Reading**, **Wide**, and **Full** document widths and remembers your choice in this browser.

The editor accepts UTF-8 and BOM-marked UTF-16 files up to 8 MiB. The preview renders tables, task lists, block quotes, links, and fenced code blocks. It shows Markdown images as alt text.

## Save, share, and recover edits

- Choose **Save** or press **Ctrl+S** or **Cmd+S**. The app writes to the original file when the browser grants write access. For files opened without a writable file handle, it opens a save dialog where supported or downloads a copy. On iPhone and iPad, the button may read **Save a Copy**.
- The **More** menu shows **Save As**, **Download Markdown**, and **Share Markdown** or **Copy Markdown** when available. Downloading a copy leaves pending changes to the original file marked as unsaved.
- The app processes files on your device. When browser storage is available, the served app keeps the latest unsaved draft on that device. Choose **Resume draft** on the start screen or from the installed app’s icon menu where supported. Save the recovered draft to a file to keep it.

## Install as an app

- **iPhone or iPad.** Open the site directly in Safari. Open **Share**, select **Add to Home Screen**, turn on **Open as Web App** if shown, and tap **Add**. If needed, open Safari’s page menu to find **Share** or check **Edit Actions** for **Add to Home Screen**. The app also shows these steps under **More → Install app**.
- **Windows.** In Edge or Chrome, use **More → Install app** when available, or install from the browser menu. Once installed, right-click a `.md` or `.markdown` file in File Explorer and choose **Open with → Markdown Editor**. Grant file access if prompted.
- **Android.** Install from Chrome. To open a Markdown file from another app, share it and select **Markdown Editor** from the share sheet.

The installed app can open offline after the first successful online load. When an update is ready, save your edits and choose **Reload app**. If you installed the app from the former `/markdown-viewer/` address, install it from the current GitHub Pages link to receive updates there.

## Run locally

Run this command from the repository root.

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8765/`. If you install the local copy, serve future updates from the same address and port.
