# Pagecraft

Pagecraft is an independent workspace for notes, meetings, and projects, built as a fast static web app. Its focused document view draws on familiar desktop workspace patterns; the code, name, sample content, and visual identity are original. Pagecraft is not affiliated with Notion Labs.

## What works

- Editable block documents with headings, lists, checklists, callouts, quotes, code blocks, and dividers
- Nested pages, favorites, duplicate, trash, restore, and page history
- Task database with table, board, calendar, gallery, and list views
- Task status, priority, due dates, quick filters, and search
- Meeting summary, notes, and transcript views
- Workspace-wide search, keyboard shortcuts, comments, page templates, and dark or light appearance
- JSON workspace backup and restore, Markdown export, and CSV task export
- Automatic browser-local saving

Keyboard shortcuts: `Ctrl/Cmd + K` opens Quick find, `Ctrl/Cmd + N` creates a page, and `/` in an empty document block opens the block picker.

## Run locally

```sh
npm install
npm run dev
```

Build the static site with `npm run build`. The output in `dist/` can be deployed to Vercel without environment variables.

## Storage and scope

Each visitor's workspace is saved in that browser using local storage. Pagecraft has no account system, server database, cross-device sync, shared live editing, calendar connection, or connected AI provider. The meeting summary is demo content. Export a JSON backup before clearing browser data.
