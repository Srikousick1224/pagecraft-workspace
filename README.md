# Pagecraft

Pagecraft is an independent, browser-based workspace for documents, nested pages, and project tracking. It is built from scratch and is not affiliated with Notion Labs.

## What works

- Editable block documents with headings, lists, checklists, callouts, quotes, code blocks, and dividers
- Nested pages, favorites, duplicate, trash, restore, and page history
- Task database with table, board, calendar, gallery, and list views
- Task status, priority, due dates, quick filters, and search
- Global page and task search, keyboard shortcuts, comments, and page templates
- Light/dark appearance, JSON workspace backup/restore, Markdown export, and CSV task export
- Automatic browser-local saving

Keyboard shortcuts: `Ctrl/Cmd + K` opens Quick find, `Ctrl/Cmd + N` creates a page, and `/` in an empty document block opens the block picker.

## Run locally

```sh
npm install
npm run dev
```

The Vite build is static and can be deployed to Vercel without environment variables.

## Storage and scope

This release saves workspace data in the current browser using local storage. It has no account system, server database, cross-device sync, shared live editing, or connected AI provider. Those features need backend services and credentials. Export a JSON backup before clearing browser data.

The public demo starts with sample workspace content. Each visitor's edits stay in that visitor's browser.

## Inspiration

Pagecraft explores familiar workspace patterns such as pages, block documents, search, and task databases. Its code, name, sample content, and visual identity are original.
