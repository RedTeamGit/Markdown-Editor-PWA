# Markdown Editor PWA

Markdown Editor is a browser-based editor for local `.md` and `.markdown` files, with synchronized Markdown and formatted editing panes. [Open the app on GitHub Pages](https://redteamgit.github.io/Markdown-Editor-PWA/).

For a portable offline copy, download [`dist/index.html`](dist/index.html) and open it in a browser. You can also use **More → Download HTML** from the hosted app. The HTML includes the Markdown parser, styles, and scripts.

## Edit a document

- Open or drop a Markdown file, choose **New document**, or choose **Try a sample**. Type in **Markdown source** on the left or edit the document directly in **Formatted editor** on the right. Both panes update as you work. Use **Swap panes** to reverse their positions. Choose **Hide source** to give the formatted editor the full workspace, or **Show source** to restore the split view. The app remembers your choice.
- The shared toolbar applies formatting to the pane you last edited. It includes headings, lists, checklists, quotes, code, links, images, tables, and dividers. In lists, press **Enter** for a new item of the same type or press it on an empty item to leave the list. Click a formatted checkbox to toggle it.
- Press **Shift+Enter** in either pane to start an empty paragraph below the current block. The app separates it with Markdown blank lines and moves the caret there. In a list, this lets you keep typing below the list without creating another item.
- In a formatted table, press **Tab** to move between cells or add a row after the last cell. Place the caret in a table cell and choose **Add column** to insert a column to its right.
- The other pane mirrors your caret. **Follow cursor** scrolls it to keep that location in view. On narrow screens, use **Markdown** and **Formatted** to switch panes. Use **Ctrl+Z** or **Cmd+Z** to undo changes across both panes.
- Choose **Read view** to read the document and use **On this page** to jump to headings. The toolbar offers **Reading**, **Wide**, and **Full** document widths and remembers your choice in this browser.

The editor accepts UTF-8 and BOM-marked UTF-16 files up to 8 MiB. Markdown images display in the formatted pane. Editing a formatted block can standardize the Markdown syntax for that block.

## Save, share, and recover edits

- Choose **Save** or press **Ctrl+S** or **Cmd+S**. The app writes to the original file when the browser grants write access. For files opened without a writable file handle, it opens a save dialog where supported or downloads a copy. On iPhone and iPad, the button may read **Save a Copy**.
- The **More** menu shows **Save As**, **Download Markdown**, and **Share Markdown** or **Copy Markdown** when available. Downloading a copy leaves pending changes to the original file marked as unsaved.
- The app processes files on your device. When browser storage is available, the served app keeps the latest unsaved draft on that device. Choose **Resume draft** on the start screen or from the installed app’s icon menu where supported. Save the recovered draft to a file to keep it.
- Choose **Reload file** to reread the original from disk. The file picker opens if the browser needs you to select the file again. If you have unsaved edits, the app asks before replacing them.
- **More → Reload app** and the browser or PWA window’s reload restore the open document and unsaved edits when browser storage is available. If the installed app starts a new session, it can reopen the most recent document.

## Install as an app

- **iPhone or iPad.** Open the site directly in Safari. Open **Share**, select **Add to Home Screen**, turn on **Open as Web App** if shown, and tap **Add**. If needed, open Safari’s page menu to find **Share** or check **Edit Actions** for **Add to Home Screen**. The app also shows these steps under **More → Install app**.
- **Windows.** In Edge or Chrome, use **More → Install app** when available, or install from the browser menu. Once installed, right-click a `.md` or `.markdown` file in File Explorer and choose **Open with → Markdown Editor**. Grant file access if prompted.
- **Android.** Install from Chrome. To open a Markdown file from another app, share it and select **Markdown Editor** from the share sheet.

The installed app can open offline after the first successful online load. The toolbar shows the running version. Choose **More → Check for updates** to check right away. When a newer version is ready, choose **Reload app** to load it and return to your document. If you installed the app from the former `/markdown-viewer/` address, install it from the current GitHub Pages link to receive updates there.

## Run locally

Run this command from the repository root.

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8765/`. If you install the local copy, serve future updates from the same address and port.

For a release, increment both the toolbar version in `dist/index.html` and the service worker version in `dist/sw.js`. The service worker activates after it has cached the matching HTML.
