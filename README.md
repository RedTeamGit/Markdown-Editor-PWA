# Markdown Viewer for Windows 11

Open `dist/index.html` directly in a browser for the portable viewer. The HTML contains the renderer, styles, and scripts. Choose **Open file** or drop a `.md` or `.markdown` file onto the page.

To install it as a Windows file viewer, serve `dist` over HTTPS and open it in Edge or Chrome. Install **Markdown Viewer** from the browser. In File Explorer, select **Open with** on a Markdown file and choose the installed viewer. The browser may ask for file access permission on first use. The app is cached for offline access after it has loaded online.

For local testing, run `python -m http.server 8765 --bind 127.0.0.1 --directory web/dist` from the workspace root and open `http://localhost:8765`.

The viewer supports UTF-8 and BOM-marked UTF-16, with an 8 MiB limit. It renders common Markdown syntax, including tables, task lists, block quotes, links, and fenced code. Images are displayed as alt text. Links to other local files can be opened independently through the file picker.
