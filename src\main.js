const STORAGE_KEY = "pagecraft.workspace.v1";
const app = document.querySelector("#app");

const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m7 10 5 5 5-5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  page: '<path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M14 3.5v5h4M8 13h8M8 17h8"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11"/>',
  board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2"/>',
  gallery: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>',
  comment: '<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8 8 0 0 1-3.3-.7L4 20l1.5-4.1A7.1 7.1 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.2.9-1.2 2.1-1.4-.6a8 8 0 0 1-1.4.8l-.2 1.5h-2.4l-.2-1.5a8 8 0 0 1-1.5-.8l-1.4.6-1.2-2.1 1.2-.9a7 7 0 0 1 0-1.7l-1.2-.9 1.2-2.1 1.4.6a8 8 0 0 1 1.5-.8l.2-1.5h2.4l.2 1.5a8 8 0 0 1 1.4.8l1.4-.6 1.2 2.1-1.2.9c.1.6.1 1.1 0 1.7Z" transform="translate(-1 -1)"/>',
  external: '<path d="M14 4h6v6m-1-5-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
  upload: '<path d="M12 15V3m-5 5 5-5 5 5M4 20h16"/>',
  trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  filter: '<path d="M4 5h16M7 12h10m-7 7h4"/>',
  sort: '<path d="M8 6h12M8 12h8M8 18h4M4 5v14m0 0-2-2m2 2 2-2"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2A5 5 0 0 0 12 3.9l-1.1 1.1M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 1 0 12 20.1l1.1-1.1"/>',
  chevrons: '<path d="m7 10 5-5 5 5M7 14l5 5 5-5"/>',
};
const ico = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.page}</svg>`;
const esc = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const uid = (prefix = "id") => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const isoDay = (offset = 0) => { const date = new Date(); date.setHours(12, 0, 0, 0); date.setDate(date.getDate() + offset); return date.toISOString().slice(0, 10); };
const stamp = () => new Date().toISOString();

function seedState() {
  const block = (type, content, extra = {}) => ({ id: uid("block"), type, content, ...extra });
  const meetingDate = new Date().toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
  const pages = [
    { id: "home", title: "Welcome to Pagecraft", icon: "✦", parentId: null, teamspace: "Private", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: "lavender", properties: { status: "Draft", category: "Getting started", tags: ["guide", "workspace"] }, comments: [], history: [], blocks: [
      block("callout", "A flexible space for your notes, projects, and the ideas between them.", { emoji: "✦" }),
      block("paragraph", "Pagecraft brings your plans and thinking into one calm workspace. Everything here is yours to shape."),
      block("h2", "Make this space your own"),
      block("todo", "Create a page for something you are working on", { checked: false }),
      block("todo", "Add your first task to the Projects database", { checked: false }),
      block("todo", "Try switching between the database views", { checked: false }),
      block("paragraph", "Tip: type “/” in an empty block to choose a block type. Your workspace saves automatically in this browser."),
      block("divider", ""),
      block("quote", "Small, consistent steps turn a blank page into a useful system."),
    ] },
    { id: "strategy", title: "Product strategy", icon: "🎯", parentId: null, teamspace: "Private", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: "peach", properties: { status: "In progress", category: "Planning", tags: ["product", "2026"] }, comments: [], history: [], blocks: [
      block("h2", "North star"), block("paragraph", "Help small teams turn scattered thoughts into clear, connected work."),
      block("h2", "This quarter"), block("bullet", "Make the core writing experience feel effortless"), block("bullet", "Give every project a clear home and a useful view"), block("bullet", "Keep private work private by default"),
      block("callout", "A good workspace should make the next step obvious.", { emoji: "💡" }),
      block("h2", "Open questions"), block("paragraph", "What do we want to learn from our first group of users? Which workflows deserve a template?"),
    ] },
    { id: "meeting-library", title: "My meetings", icon: "▤", parentId: null, teamspace: "Private", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: null, properties: { status: "Active", category: "Meetings", tags: ["notes"] }, comments: [], history: [], blocks: [block("paragraph", "A home for meeting notes, decisions, and follow-ups.")] },
    { id: "meeting", title: `Team sync @${meetingDate}`, icon: "📅", parentId: "meeting-library", teamspace: "Private", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: null, properties: { event: "Team meeting", filedIn: "My meetings", date: meetingDate, attendees: "Empty", summary: "A focused team sync to align on current work, review open questions, and leave with clear next steps.", highlights: ["The new workspace flow is ready for a design review.", "Search and page navigation are the next polish priorities.", "Share a preview with the team after the review."] }, comments: [], history: [], blocks: [
      block("paragraph", `Week of ${new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" })}`),
      block("h2", "Highlights"), block("bullet", "Shipped the first workspace shell"), block("bullet", "Collected feedback on page navigation"),
      block("h2", "Decisions"), block("todo", "Keep the starter experience simple and local-first", { checked: true }), block("todo", "Add a flexible task board alongside docs", { checked: false }),
      block("h2", "Next week"), block("paragraph", "Refine the database views and make the page editor keyboard-friendly."),
    ] },
    { id: "playbook", title: "Brand playbook", icon: "🎨", parentId: null, teamspace: "Design", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: "sage", properties: { status: "In progress", category: "Design", tags: ["brand", "reference"] }, comments: [], history: [], blocks: [
      block("paragraph", "A small collection of principles to keep the product feeling clear, warm, and easy to use."),
      block("h2", "Principles"), block("number", "Clarity before cleverness"), block("number", "Give every action helpful feedback"), block("number", "Use color to add meaning, never noise"),
      block("h2", "Voice"), block("quote", "Friendly, capable, and direct. Make the complicated feel manageable."),
    ] },
    { id: "tasks", title: "Projects & tasks", icon: "◫", parentId: null, teamspace: "Product", kind: "database", createdAt: stamp(), updatedAt: stamp(), cover: null, properties: { status: "Active", category: "Projects", tags: ["team"] }, comments: [], history: [], blocks: [] },
  ];
  const tasks = [
    { id: uid("task"), title: "Shape the workspace home", status: "In progress", priority: "High", due: isoDay(1), tags: ["Design", "Product"], owner: "Sam Rivera", notes: "Set a calm starting point with clear paths into the work." },
    { id: uid("task"), title: "Create the first project brief", status: "Not started", priority: "Medium", due: isoDay(2), tags: ["Writing"], owner: "Sam Rivera", notes: "Try the project brief template and add a goal, owner, and milestones." },
    { id: uid("task"), title: "Review feedback from the team", status: "Done", priority: "Low", due: isoDay(-1), tags: ["Research"], owner: "Maya Chen", notes: "Collect a few notes about navigation and writing flow." },
    { id: uid("task"), title: "Polish the block editor", status: "In progress", priority: "High", due: isoDay(4), tags: ["Product"], owner: "Jordan Lee", notes: "Make headings, checklists, and slash commands feel natural." },
    { id: uid("task"), title: "Add a team notes template", status: "Not started", priority: "Medium", due: isoDay(5), tags: ["Writing", "Team"], owner: "Maya Chen", notes: "Keep the weekly ritual light, useful, and easy to reuse." },
    { id: uid("task"), title: "Test the calendar view", status: "Not started", priority: "Low", due: isoDay(7), tags: ["Product"], owner: "Sam Rivera", notes: "Check how due dates read in a compact month layout." },
    { id: uid("task"), title: "Document local backups", status: "Done", priority: "Medium", due: isoDay(-3), tags: ["Engineering"], owner: "Jordan Lee", notes: "Explain JSON export and restore in the workspace settings." },
    { id: uid("task"), title: "Share the preview with design", status: "In progress", priority: "Medium", due: isoDay(9), tags: ["Design"], owner: "Maya Chen", notes: "Gather feedback on spacing, typography, and mobile behavior." },
  ];
  return {
    version: 1,
    profile: { name: "Sam Rivera", initials: "SR" },
    pages,
    teamspaces: ["Product", "Design"],
    tasks,
    trash: [],
    favorites: ["strategy", "tasks"],
    theme: "dark",
    settings: { compact: false, fullWidth: false },
    ui: { activePageId: "meeting", sidebarCollapsed: false, collapsedTeamspaces: [], databaseView: "table", taskQuery: "", taskFilter: "all", taskSort: "due", calendarOffset: 0, meetingTab: "summary", modal: null },
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      if (data?.version === 1 && Array.isArray(data.pages) && Array.isArray(data.tasks)) {
        return { ...seedState(), ...data, ui: { ...seedState().ui, ...(data.ui || {}) }, settings: { ...seedState().settings, ...(data.settings || {}) } };
      }
    }
  } catch (error) { console.warn("Pagecraft could not read the saved workspace.", error); }
  return seedState();
}
let state = loadState();
let saveTimer;
let toastTimer;
const editSessions = new Set();

function persist(showFeedback = false) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); if (showFeedback) toast("Saved in this browser"); }
    catch { toast("Storage is full. Export a backup to keep your work safe."); }
  }, 120);
}
function flushSave() { clearTimeout(saveTimer); try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { toast("Could not save. Export a backup before closing this page."); } }
function toast(message) {
  const node = document.querySelector("#toast");
  if (node) node.textContent = message;
  else { const el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.textContent = message; document.body.append(el); }
  clearTimeout(toastTimer); toastTimer = setTimeout(() => document.querySelector("#toast")?.remove(), 2400);
}
function pageById(id) { return state.pages.find(page => page.id === id); }
function activePage() { return pageById(state.ui.activePageId) || pageById("home"); }
function findPageTitle(id) { return pageById(id)?.title || "Untitled"; }
function go(id) { flushSave(); state.ui.activePageId = id; state.ui.modal = null; state.ui.slashFor = null; persist(); render(); }
function newBlock(type = "paragraph", content = "", extra = {}) { return { id: uid("block"), type, content, ...extra }; }
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function snapshotPage(page) {
  if (!page) return;
  const last = page.history?.[0];
  if (last && Date.now() - new Date(last.savedAt).getTime() < 4000) return;
  page.history = [{ id: uid("version"), savedAt: stamp(), title: page.title, icon: page.icon, blocks: clone(page.blocks || []), properties: clone(page.properties || {}) }, ...(page.history || [])].slice(0, 16);
}
function updatePage(page, shouldSave = true) { page.updatedAt = stamp(); if (shouldSave) persist(); }
function humanDate(value, options = { month: "short", day: "numeric" }) { if (!value) return "No date"; const date = new Date(`${value}T12:00:00`); return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, options); }
function relativeDate(value) {
  if (!value) return "No due date";
  const target = new Date(`${value}T00:00:00`); const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((target - today) / 86400000);
  if (days === 0) return "Today"; if (days === 1) return "Tomorrow"; if (days === -1) return "Yesterday";
  return humanDate(value);
}
function pageTree(pages, parentId = null, depth = 0) {
  return pages.filter(page => (page.parentId || null) === parentId && page.id !== "home" && page.id !== "tasks").map(page => `
    <div class="tree-row-wrap">
      <button class="tree-row ${state.ui.activePageId === page.id ? "is-active" : ""}" data-action="navigate" data-id="${esc(page.id)}" style="--depth:${depth}" title="${esc(page.title)}">
        <span class="tree-icon">${esc(page.icon || "📄")}</span><span class="tree-label">${esc(page.title || "Untitled")}</span><span class="tree-more" data-action="page-menu" data-id="${esc(page.id)}" aria-label="Page options">${ico("dots", 14)}</span>
      </button>
      ${pageTree(pages, page.id, depth + 1)}
    </div>`).join("");
}
function navButton(id, label, icon, active = false, extra = "") {
  return `<button class="side-nav ${active ? "is-active" : ""}" data-action="navigate" data-id="${id}" ${extra}><span class="nav-icon">${ico(icon, 16)}</span><span>${label}</span></button>`;
}
function renderSidebar() {
  const favorites = state.favorites.map(pageById).filter(Boolean);
  const privatePages = state.pages.filter(page => page.teamspace === "Private");
  const teamspaces = state.teamspaces || ["Product", "Design"];
  return `<aside class="sidebar ${state.ui.sidebarCollapsed ? "is-collapsed" : ""}" aria-label="Workspace navigation">
    <div class="sidebar-brand-row">
      <button class="workspace-switcher" data-action="workspace-menu" aria-label="Switch workspace"><span class="brand-mark">P</span><span class="workspace-labels"><strong>Pagecraft</strong><small>Personal workspace</small></span>${ico("down", 13)}</button>
      <button class="icon-button sidebar-collapse" data-action="toggle-sidebar" aria-label="Collapse sidebar">${ico("menu", 17)}</button>
    </div>
    <div class="sidebar-user"><span class="avatar">${esc(state.profile.initials || "SR")}</span><span class="sidebar-user-label">${esc(state.profile.name || "Your workspace")}</span><button class="tiny-icon" data-action="user-menu" aria-label="Account menu">${ico("dots", 14)}</button></div>
    <div class="sidebar-scroll">
      <div class="sidebar-group main-nav">
        ${navButton("home", "Home", "home", state.ui.activePageId === "home")}
        <button class="side-nav" data-action="search"><span class="nav-icon">${ico("search", 16)}</span><span>Quick find</span><kbd>⌘ K</kbd></button>
        ${navButton("templates", "Templates", "grid", state.ui.activePageId === "templates")}
        ${navButton("inbox", "Inbox", "comment", state.ui.activePageId === "inbox")}
      </div>
      ${favorites.length ? `<div class="sidebar-section"><div class="section-label"><span>FAVORITES</span></div>${favorites.map(page => `<button class="side-nav favorite-row ${state.ui.activePageId === page.id ? "is-active" : ""}" data-action="navigate" data-id="${esc(page.id)}"><span class="nav-icon">${esc(page.icon || "⭐")}</span><span>${esc(page.title)}</span></button>`).join("")}</div>` : ""}
      <div class="sidebar-section workspace-pages">
        <div class="section-label"><span>PRIVATE</span><button class="tiny-icon" data-action="create-page" aria-label="Add private page">${ico("plus", 14)}</button></div>
        ${navButton("home", "Getting started", "page", state.ui.activePageId === "home")}
        ${privatePages.filter(page => page.id !== "home" && page.id !== "tasks" && !page.parentId).map(page => `<button class="side-nav page-nav ${state.ui.activePageId === page.id ? "is-active" : ""}" data-action="navigate" data-id="${esc(page.id)}"><span class="nav-icon">${esc(page.icon || "📄")}</span><span>${esc(page.title)}</span><span class="tiny-icon nav-row-action" data-action="page-menu" data-id="${esc(page.id)}" aria-label="Page options">${ico("dots", 13)}</span></button>${pageTree(state.pages, page.id)}`).join("")}
        <button class="side-nav new-page-row" data-action="create-page"><span class="nav-icon">${ico("plus", 15)}</span><span>Add a page</span></button>
      </div>
      <div class="sidebar-section">
        <div class="section-label"><span>TEAMSPACES</span><button class="tiny-icon" data-action="create-teamspace" aria-label="Add teamspace">${ico("plus", 14)}</button></div>
        ${teamspaces.map((team, index) => `<div class="teamspace-group"><button class="teamspace-heading ${index ? "teamspace-secondary" : ""}" data-action="toggle-teamspace" data-team="${esc(team)}" aria-expanded="${!(state.ui.collapsedTeamspaces || []).includes(team)}"><span class="team-dot ${index % 2 ? "dot-rose" : "dot-indigo"}"></span><span>${esc(team)}</span>${ico("down", 13)}</button><div class="teamspace-pages ${(state.ui.collapsedTeamspaces || []).includes(team) ? "is-hidden" : ""}">${state.pages.filter(page => page.teamspace === team && page.id !== "tasks").map(page => `<button class="side-nav page-nav ${state.ui.activePageId === page.id ? "is-active" : ""}" data-action="navigate" data-id="${esc(page.id)}"><span class="nav-icon">${esc(page.icon || "📄")}</span><span>${esc(page.title)}</span><span class="tiny-icon nav-row-action" data-action="page-menu" data-id="${esc(page.id)}" aria-label="Page options">${ico("dots", 13)}</span></button>`).join("")}${team === "Product" ? `<button class="side-nav page-nav ${state.ui.activePageId === "tasks" ? "is-active" : ""}" data-action="navigate" data-id="tasks"><span class="nav-icon">◫</span><span>Projects & tasks</span><span class="tiny-icon nav-row-action" data-action="page-menu" data-id="tasks" aria-label="Database options">${ico("dots", 13)}</span></button>` : ""}</div></div>`).join("")}
      </div>
    </div>
    <div class="sidebar-bottom">
      <button class="side-nav" data-action="navigate" data-id="trash"><span class="nav-icon">${ico("trash", 15)}</span><span>Trash</span></button>
      <button class="side-nav" data-action="navigate" data-id="settings"><span class="nav-icon">${ico("settings", 15)}</span><span>Settings</span></button>
      <div class="storage-note"><span class="storage-dot"></span><span>Saved on this device</span></div>
    </div>
  </aside>`;
}
function pageCrumbs(page) {
  const chain = []; let current = page; let guard = 0;
  while (current && guard++ < 10) { chain.unshift(current); current = current.parentId ? pageById(current.parentId) : null; }
  return chain.map((item, index) => `<button data-action="navigate" data-id="${esc(item.id)}" class="crumb ${index === chain.length - 1 ? "is-current" : ""}">${esc(item.title || "Untitled")}</button>${index < chain.length - 1 ? `<span class="crumb-sep">/</span>` : ""}`).join("");
}
function renderTopbar() {
  const page = activePage();
  const edited = page?.updatedAt ? new Date(page.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "today";
  const favorite = page && state.favorites.includes(page.id);
  return `<header class="topbar">
    <button class="icon-button sidebar-toggle" data-action="toggle-sidebar" aria-label="Toggle sidebar">${ico("menu", 18)}</button>
    <div class="breadcrumbs">${page ? pageCrumbs(page) : `<span class="crumb is-current">${state.ui.activePageId === "tasks" ? "Inbox" : state.ui.activePageId}</span>`}</div>
    <div class="topbar-spacer"></div>
    <span class="save-indicator"><span class="save-dot"></span>Edited ${edited}</span>
    <button class="icon-button top-action" data-action="favorite-page" aria-label="${favorite ? "Remove from" : "Add to"} favorites" title="${favorite ? "Remove from" : "Add to"} favorites">${ico("star", 16)}</button>
    <button class="icon-button top-action" data-action="comments" aria-label="Comments" title="Comments">${ico("comment", 16)}</button>
    <button class="top-share" data-action="share">Share</button>
    <button class="icon-button top-search" data-action="search" aria-label="Search">${ico("search", 17)}</button>
    <button class="top-avatar" data-action="user-menu" aria-label="Open account menu">${esc(state.profile.initials || "SR")}</button>
  </header>`;
}
function renderHome() {
  const done = state.tasks.filter(task => task.status === "Done").length;
  const active = state.tasks.filter(task => task.status !== "Done").length;
  const openPages = state.pages.filter(page => page.kind !== "database" && page.id !== "home").slice(0, 3);
  const upcoming = [...state.tasks].filter(task => task.status !== "Done").sort((a, b) => (a.due || "").localeCompare(b.due || "")).slice(0, 4);
  const today = new Date();
  const salutation = today.getHours() < 12 ? "Good morning" : today.getHours() < 17 ? "Good afternoon" : "Good evening";
  return `<main class="home-content page-content">
    <div class="home-date">${today.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div>
    <section class="home-welcome">
      <div><h1>${salutation}, ${esc((state.profile.name || "friend").split(" ")[0])} <span class="wave">✦</span></h1><p>Your workspace is ready when you are.</p></div>
      <button class="button button-primary" data-action="create-page">${ico("plus", 16)} New page</button>
    </section>
    <section class="home-hero-card">
      <div class="hero-copy"><span class="eyebrow"><span class="eyebrow-dot"></span> YOUR SPACE, YOUR RHYTHM</span><h2>Good work starts with<br/>a little clarity.</h2><p>Collect your thoughts, shape the next step, and keep the important things close.</p><button class="text-button" data-action="navigate" data-id="strategy">Explore your workspace ${ico("arrow", 15)}</button></div>
      <div class="hero-art" aria-hidden="true"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-paper paper-back"></div><div class="hero-paper paper-front"><span class="paper-dot"></span><span class="paper-line line-a"></span><span class="paper-line line-b"></span><span class="paper-line line-c"></span><span class="paper-tag">a good idea</span></div><span class="hero-spark spark-a">✳</span><span class="hero-spark spark-b">✦</span></div>
    </section>
    <section class="stat-grid">
      <button class="stat-card" data-action="navigate" data-id="tasks"><span class="stat-icon stat-blue">${ico("grid", 17)}</span><span class="stat-label">Open tasks</span><strong>${active}</strong><small>across your workspace</small></button>
      <button class="stat-card" data-action="navigate" data-id="tasks"><span class="stat-icon stat-green">${ico("check", 17)}</span><span class="stat-label">Completed</span><strong>${done}</strong><small>small steps add up</small></button>
      <button class="stat-card" data-action="navigate" data-id="templates"><span class="stat-icon stat-peach">${ico("page", 17)}</span><span class="stat-label">Your pages</span><strong>${state.pages.filter(page => page.kind !== "database").length}</strong><small>notes, plans, and ideas</small></button>
    </section>
    <section class="home-section">
      <div class="section-heading"><div><span class="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recent pages</h2></div><button class="button button-quiet" data-action="create-page">Create page ${ico("plus", 15)}</button></div>
      <div class="recent-grid">${openPages.map((page, i) => `<button class="recent-card recent-${i}" data-action="navigate" data-id="${esc(page.id)}"><span class="recent-icon">${esc(page.icon || "📄")}</span><span class="recent-title">${esc(page.title)}</span><span class="recent-meta">${esc(page.properties?.category || page.teamspace)} <span>·</span> Edited ${relativeDate((page.updatedAt || "").slice(0, 10))}</span><span class="recent-arrow">${ico("arrow", 15)}</span></button>`).join("")}</div>
    </section>
    <section class="home-section lower-home-grid">
      <div class="home-panel"><div class="section-heading compact-heading"><div><span class="eyebrow">A FEW NEXT STEPS</span><h2>Coming up</h2></div><button class="link-button" data-action="navigate" data-id="tasks">View all ${ico("arrow", 14)}</button></div>
        <div class="upcoming-list">${upcoming.map(task => `<button class="upcoming-row" data-action="edit-task" data-id="${esc(task.id)}"><span class="task-check ${task.status === "Done" ? "checked" : ""}" data-action="toggle-task" data-id="${esc(task.id)}">${task.status === "Done" ? ico("check", 12) : ""}</span><span class="upcoming-name">${esc(task.title)}</span><span class="priority-dot priority-${task.priority.toLowerCase()}"></span><span class="upcoming-date">${relativeDate(task.due)}</span></button>`).join("")}</div>
        <button class="add-task-inline" data-action="new-task">${ico("plus", 14)} Add a task</button>
      </div>
      <div class="home-panel focus-panel"><div class="section-heading compact-heading"><div><span class="eyebrow">A SPACE TO THINK</span><h2>Make room for an idea</h2></div><span class="panel-spark">✳</span></div><p>Start with a blank page, or pick a template to give your thoughts a gentle nudge.</p><div class="focus-actions"><button class="focus-action" data-action="create-page"><span class="focus-action-icon">${ico("plus", 17)}</span><span><strong>Blank page</strong><small>Start with a clean slate</small></span>${ico("chevron", 15)}</button><button class="focus-action" data-action="navigate" data-id="templates"><span class="focus-action-icon template-icon">${ico("grid", 17)}</span><span><strong>Browse templates</strong><small>Find a starting point</small></span>${ico("chevron", 15)}</button></div></div>
    </section>
    <footer class="home-footer">Pagecraft <span>·</span> Made for the work in between</footer>
  </main>`;
}

function blockText(block) { return esc(block.content || "").replace(/\n/g, "<br>") || "<br>"; }
function renderBlock(block) {
  const blockClass = `block-row block-${esc(block.type)}`;
  const editor = `<div class="block-text" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-placeholder="${block.type === "paragraph" ? "Type something, or press '/' for commands" : "Write here…"}" aria-label="${esc(block.type)} block">${blockText(block)}</div>`;
  if (block.type === "divider") return `<div class="${blockClass}" data-block-row="${esc(block.id)}"><span class="block-handle">⠿</span><hr/><button class="block-more" data-action="block-menu" data-id="${esc(block.id)}" aria-label="Block options">${ico("dots", 14)}</button></div>`;
  if (block.type === "todo") return `<div class="${blockClass} ${block.checked ? "is-checked" : ""}" data-block-row="${esc(block.id)}"><span class="block-handle">⠿</span><input type="checkbox" class="todo-check" data-action="toggle-block" data-id="${esc(block.id)}" ${block.checked ? "checked" : ""} aria-label="Mark checklist item complete"/>${editor}<button class="block-more" data-action="block-menu" data-id="${esc(block.id)}" aria-label="Block options">${ico("dots", 14)}</button></div>`;
  if (block.type === "callout") return `<div class="${blockClass}" data-block-row="${esc(block.id)}"><span class="block-handle">⠿</span><span class="callout-emoji">${esc(block.emoji || "💡")}</span>${editor}<button class="block-more" data-action="block-menu" data-id="${esc(block.id)}" aria-label="Block options">${ico("dots", 14)}</button></div>`;
  const tag = block.type === "h1" ? "h2" : block.type === "h2" ? "h3" : block.type === "h3" ? "h4" : "div";
  const prefix = block.type === "bullet" ? `<span class="list-marker">•</span>` : block.type === "number" ? `<span class="list-marker list-number">${esc(block.number || "1.")}</span>` : block.type === "quote" ? `<span class="quote-marker"></span>` : "";
  return `<div class="${blockClass}" data-block-row="${esc(block.id)}"><span class="block-handle">⠿</span>${prefix}<${tag} class="block-text" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-placeholder="${block.type.startsWith("h") ? "Heading" : "Type something, or press '/' for commands"}" aria-label="${esc(block.type)} block">${blockText(block)}</${tag}><button class="block-more" data-action="block-menu" data-id="${esc(block.id)}" aria-label="Block options">${ico("dots", 14)}</button></div>`;
}
function renderProperties(page) {
  const props = page.properties || (page.properties = {});
  if (page.id === "meeting") return `<div class="meeting-properties" aria-label="Meeting properties">
    <div class="meeting-property"><span class="meeting-property-icon">${ico("calendar", 14)}</span><div><small>Event</small><strong>${esc(props.event || "Team meeting")}</strong></div></div>
    <button class="meeting-property meeting-property-link" data-action="navigate" data-id="meeting-library"><span class="meeting-property-icon">${ico("page", 14)}</span><div><small>Filed in</small><strong>${esc(props.filedIn || "My meetings")}</strong></div></button>
    <div class="meeting-property"><span class="meeting-property-icon">${ico("clock", 14)}</span><div><small>Date</small><strong>${esc(props.date || "Add a date")}</strong></div></div>
    <div class="meeting-property"><span class="meeting-property-icon">${ico("comment", 14)}</span><div><small>Attendees</small><strong>${esc(props.attendees || "Empty")}</strong></div></div>
  </div>`;
  return `<div class="doc-properties">
    <div class="property-item"><span class="property-label">Status</span><select class="property-select" data-action="page-property" data-key="status" aria-label="Page status"><option ${props.status === "Draft" ? "selected" : ""}>Draft</option><option ${props.status === "In progress" ? "selected" : ""}>In progress</option><option ${props.status === "Published" ? "selected" : ""}>Published</option></select></div>
    <div class="property-item"><span class="property-label">Type</span><button class="property-pill category-pill" data-action="edit-category">${esc(props.category || "Add a type")}</button></div>
    <div class="property-item"><span class="property-label">Tags</span><div class="tag-list">${(props.tags || []).map(tag => `<span class="tag-chip">${esc(tag)}</span>`).join("")}<button class="tag-add" data-action="add-tag" aria-label="Add tag">${ico("plus", 12)}</button></div></div>
  </div>`;
}
function renderMeetingTabs() {
  const active = state.ui.meetingTab || "summary";
  return `<div class="meeting-tabs" role="tablist" aria-label="Meeting sections">
    <button class="meeting-tab ${active === "summary" ? "is-active" : ""}" role="tab" aria-selected="${active === "summary"}" data-action="meeting-tab" data-tab="summary">${ico("spark", 14)}Summary</button>
    <button class="meeting-tab ${active === "notes" ? "is-active" : ""}" role="tab" aria-selected="${active === "notes"}" data-action="meeting-tab" data-tab="notes">${ico("page", 14)}Notes</button>
    <button class="meeting-tab ${active === "transcript" ? "is-active" : ""}" role="tab" aria-selected="${active === "transcript"}" data-action="meeting-tab" data-tab="transcript">${ico("list", 14)}Transcript</button>
  </div>`;
}
function renderMeetingContent(page) {
  const active = state.ui.meetingTab || "summary";
  if (active === "notes") return `<section class="block-editor meeting-notes" aria-label="Meeting notes">${(page.blocks || []).map(renderBlock).join("")}<button class="add-block-button" data-action="add-block" data-after="${esc((page.blocks || []).at(-1)?.id || "")}"><span>+</span> Add a block</button></section>`;
  if (active === "transcript") return `<section class="transcript-empty"><span class="transcript-icon">${ico("calendar", 24)}</span><h2>No transcript captured</h2><p>Meeting notes are ready when you are. Add a note or switch back to the summary.</p><button class="button button-secondary" data-action="meeting-tab" data-tab="notes">Open notes ${ico("arrow", 14)}</button></section>`;
  const props = page.properties || {};
  const highlights = Array.isArray(props.highlights) ? props.highlights : [];
  return `<section class="meeting-summary"><div class="summary-label">MEETING SUMMARY</div><p class="summary-intro">${esc(props.summary || "Add a short summary for this meeting.")}</p><div class="summary-rule"></div><div class="summary-section-heading"><span>Key takeaways</span><span>${highlights.length} points</span></div><ul class="takeaway-list">${highlights.map((item, index) => `<li><span class="takeaway-index">0${index + 1}</span><span>${esc(item)}</span></li>`).join("") || `<li class="takeaway-empty">Add notes to capture the important points.</li>`}</ul><div class="summary-footer"><span class="summary-dot"></span> Everything from this meeting stays in your workspace</div></section>`;
}
function renderDoc(page) {
  const edited = page.updatedAt ? new Date(page.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "just now";
  const meeting = page.id === "meeting";
  return `<main class="doc-scroll ${state.settings.fullWidth ? "is-wide" : ""}">
    ${page.cover ? `<div class="page-cover cover-${esc(page.cover)}"><button class="cover-button" data-action="change-cover">${ico("spark", 14)} Change cover</button><span class="cover-orb"></span></div>` : ""}
    <div class="doc-container ${meeting ? "meeting-document" : ""}">
      <div class="doc-toolbar"><span class="doc-space-label"><span class="space-dot ${page.teamspace === "Design" ? "dot-rose" : "dot-indigo"}"></span>${esc(page.teamspace || "Private")}</span><span class="doc-toolbar-sep">·</span><span class="edited-label">Edited ${edited}</span><span class="toolbar-spacer"></span><button class="doc-toolbar-button" data-action="history">${ico("clock", 15)}<span>History</span></button><button class="doc-toolbar-button" data-action="comments">${ico("comment", 15)}<span>${(page.comments || []).length || "Comment"}</span></button><button class="doc-toolbar-button" data-action="share">${ico("external", 15)}<span>Share</span></button><button class="icon-button doc-menu-button" data-action="page-menu" data-id="${esc(page.id)}" aria-label="Page menu">${ico("dots", 17)}</button></div>
      <div class="doc-title-area"><button class="doc-page-icon" data-action="icon-picker" aria-label="Change page icon">${esc(page.icon || "📄")}</button><input class="page-title-input" value="${esc(page.title)}" aria-label="Page title" maxlength="140" /></div>
      ${renderProperties(page)}
      ${meeting ? renderMeetingTabs() : `<div class="doc-divider"></div>`}
      ${meeting ? renderMeetingContent(page) : `<section class="block-editor" aria-label="Document content">${(page.blocks || []).map(renderBlock).join("")}<button class="add-block-button" data-action="add-block" data-after="${esc((page.blocks || []).at(-1)?.id || "")}"><span>+</span> Add a block</button></section>`}
      <div class="doc-end-note"><span>↵</span> Type <kbd>/</kbd> for blocks <span class="end-dot">·</span> Your changes stay on this device</div>
    </div>
  </main>`;
}

const statusNames = ["Not started", "In progress", "Done"];
const priorities = ["Low", "Medium", "High"];
const viewInfo = { table: ["Table", "table"], board: ["Board", "board"], calendar: ["Calendar", "calendar"], gallery: ["Gallery", "gallery"], list: ["List", "list"] };
function visibleTasks() {
  let tasks = [...state.tasks];
  const query = (state.ui.taskQuery || "").trim().toLowerCase();
  if (query) tasks = tasks.filter(task => [task.title, task.status, task.priority, task.owner, ...(task.tags || [])].join(" ").toLowerCase().includes(query));
  if (state.ui.taskFilter === "open") tasks = tasks.filter(task => task.status !== "Done");
  if (state.ui.taskFilter === "done") tasks = tasks.filter(task => task.status === "Done");
  if (state.ui.taskFilter === "overdue") tasks = tasks.filter(task => task.status !== "Done" && task.due && task.due < isoDay(0));
  const sorter = state.ui.taskSort || "due";
  tasks.sort((a, b) => sorter === "priority" ? priorities.indexOf(b.priority) - priorities.indexOf(a.priority) : sorter === "title" ? a.title.localeCompare(b.title) : sorter === "status" ? statusNames.indexOf(a.status) - statusNames.indexOf(b.status) : (a.due || "9999").localeCompare(b.due || "9999"));
  return tasks;
}
function statusSelect(task, compact = false) {
  const cls = `status-select status-${task.status.toLowerCase().replaceAll(" ", "-")}`;
  return `<select class="${cls} ${compact ? "status-select-compact" : ""}" data-action="task-status" data-id="${esc(task.id)}" aria-label="Status for ${esc(task.title)}">${statusNames.map(status => `<option ${task.status === status ? "selected" : ""}>${status}</option>`).join("")}</select>`;
}
function priorityChip(task) { return `<span class="priority-chip priority-${task.priority.toLowerCase()}"><span class="priority-dot"></span>${esc(task.priority)}</span>`; }
function taskMenu(task) { return `<button class="tiny-icon task-more" data-action="edit-task" data-id="${esc(task.id)}" aria-label="Edit ${esc(task.title)}">${ico("dots", 14)}</button>`; }
function renderTaskTable(tasks) {
  return `<div class="table-wrap"><table class="task-table"><thead><tr><th class="task-name-th">Task name</th><th>Status</th><th>Priority</th><th>Due date</th><th>Owner</th><th></th></tr></thead><tbody>${tasks.length ? tasks.map(task => `<tr><td class="task-name-cell"><button class="task-open" data-action="edit-task" data-id="${esc(task.id)}"><span class="table-task-icon">${task.status === "Done" ? `<span class="task-done">${ico("check", 12)}</span>` : `<span class="task-empty"></span>`}</span><span><strong>${esc(task.title)}</strong><small>${(task.tags || []).map(tag => `<span>${esc(tag)}</span>`).join("")}</small></span></button></td><td>${statusSelect(task)}</td><td>${priorityChip(task)}</td><td><span class="due-cell ${task.due < isoDay(0) && task.status !== "Done" ? "is-overdue" : ""}">${ico("calendar", 13)}${relativeDate(task.due)}</span></td><td><span class="owner-cell"><span class="owner-avatar owner-${esc((task.owner || "").charCodeAt(0) % 3)}">${esc((task.owner || "?").split(" ").map(s => s[0]).join(""))}</span>${esc(task.owner || "Unassigned")}</span></td><td>${taskMenu(task)}</td></tr>`).join("") : `<tr><td colspan="6"><div class="empty-state small-empty"><span class="empty-icon">⌕</span><strong>No tasks found</strong><p>Try another search or create a new task.</p></div></td></tr>`}</tbody></table></div>`;
}
function renderTaskBoard(tasks) {
  return `<div class="board-grid">${statusNames.map(status => { const group = tasks.filter(task => task.status === status); return `<section class="board-column" data-status-column="${esc(status)}"><header class="board-column-head"><span class="board-status-dot dot-${status === "Done" ? "green" : status === "In progress" ? "blue" : "gray"}"></span><strong>${esc(status)}</strong><span class="board-count">${group.length}</span><button class="tiny-icon" data-action="new-task" data-status="${esc(status)}" aria-label="Add task to ${esc(status)}">${ico("plus", 14)}</button></header><div class="board-card-list" data-drop-status="${esc(status)}">${group.map(task => `<article class="board-card" draggable="true" data-draggable-task="${esc(task.id)}" data-action="edit-task" data-id="${esc(task.id)}"><div class="board-card-tags">${(task.tags || []).slice(0, 2).map(tag => `<span class="tag-chip">${esc(tag)}</span>`).join("")}</div><h3>${esc(task.title)}</h3><p>${esc(task.notes || "Add a little context to this task.")}</p><div class="board-card-footer">${priorityChip(task)}<span class="board-card-date">${ico("calendar", 12)}${humanDate(task.due)}</span><span class="owner-avatar owner-${esc((task.owner || "").charCodeAt(0) % 3)}">${esc((task.owner || "?").split(" ").map(s => s[0]).join(""))}</span></div></article>`).join("")}</div><button class="board-add" data-action="new-task" data-status="${esc(status)}">${ico("plus", 14)} Add a task</button></section>`; }).join("")}</div>`;
}
function renderTaskCalendar(tasks) {
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + (state.ui.calendarOffset || 0));
  const firstDay = base.getDay(); const gridStart = new Date(base); gridStart.setDate(1 - firstDay);
  const cells = Array.from({ length: 42 }, (_, i) => { const day = new Date(gridStart); day.setDate(gridStart.getDate() + i); const iso = day.toISOString().slice(0, 10); return `<div class="calendar-day ${day.getMonth() !== base.getMonth() ? "is-other-month" : ""} ${iso === isoDay(0) ? "is-today" : ""}"><span class="calendar-day-num">${day.getDate()}</span><div class="calendar-events">${tasks.filter(task => task.due === iso).slice(0, 3).map(task => `<button class="calendar-event event-${task.status.toLowerCase().replaceAll(" ", "-")}" data-action="edit-task" data-id="${esc(task.id)}">${esc(task.title)}</button>`).join("")}${tasks.filter(task => task.due === iso).length > 3 ? `<span class="more-events">+${tasks.filter(task => task.due === iso).length - 3} more</span>` : ""}</div></div>`; }).join("");
  return `<div class="calendar-monthbar"><div><button class="icon-button" data-action="calendar-prev" aria-label="Previous month">‹</button><button class="icon-button" data-action="calendar-next" aria-label="Next month">›</button><strong>${base.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</strong></div><button class="button button-quiet" data-action="calendar-today">Today</button></div><div class="calendar-grid"><div class="calendar-weekdays">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => `<span>${day}</span>`).join("")}</div><div class="calendar-days">${cells}</div></div>`;
}
function renderTaskGallery(tasks) {
  return `<div class="gallery-grid">${tasks.map(task => `<article class="gallery-card" tabindex="0" role="button" data-action="edit-task" data-id="${esc(task.id)}"><span class="gallery-card-cover cover-${task.priority.toLowerCase()}"><span class="gallery-cover-symbol">${task.status === "Done" ? "✓" : task.status === "In progress" ? "↗" : "✳"}</span></span><span class="gallery-card-body"><span class="gallery-card-title">${esc(task.title)}</span><span class="gallery-card-notes">${esc(task.notes || "No notes yet")}</span><span class="gallery-card-meta"><span class="status-select status-${task.status.toLowerCase().replaceAll(" ", "-")} status-select-compact">${esc(task.status)}</span>${priorityChip(task)}</span><span class="gallery-card-date">${ico("calendar", 13)}${relativeDate(task.due)}</span></span></article>`).join("")}</div>`;
}
function renderTaskList(tasks) {
  return `<div class="task-list-view">${tasks.map(task => `<div class="task-list-row"><button class="task-open" data-action="edit-task" data-id="${esc(task.id)}"><span class="task-empty"></span><span><strong>${esc(task.title)}</strong><small>${esc(task.notes || "")}</small></span></button><div class="task-list-meta">${statusSelect(task)}${priorityChip(task)}<span class="due-cell">${ico("calendar", 13)}${relativeDate(task.due)}</span>${taskMenu(task)}</div></div>`).join("") || `<div class="empty-state"><span class="empty-icon">☷</span><strong>No tasks in this view</strong><p>Create a task to get started.</p></div>`}</div>`;
}
function renderDatabase() {
  const tasks = visibleTasks();
  const view = state.ui.databaseView || "table";
  const viewContent = view === "board" ? renderTaskBoard(tasks) : view === "calendar" ? renderTaskCalendar(tasks) : view === "gallery" ? renderTaskGallery(tasks) : view === "list" ? renderTaskList(tasks) : renderTaskTable(tasks);
  return `<main class="database-content page-content">
    <div class="database-title-row"><div><div class="database-kicker"><span class="database-icon">◫</span> PRODUCT TEAMSPACE</div><h1>Projects & tasks</h1><p>One place to see what’s moving, what’s next, and who’s on it.</p></div><div class="database-title-actions"><button class="button button-quiet" data-action="database-menu">${ico("dots", 16)}<span>•••</span></button><button class="button button-primary" data-action="new-task">${ico("plus", 16)} New task</button></div></div>
    <div class="database-toolbar"><div class="view-tabs">${Object.entries(viewInfo).map(([id, [label, icon]]) => `<button class="view-tab ${view === id ? "is-active" : ""}" data-action="set-view" data-view="${id}">${ico(icon, 15)}${label}</button>`).join("")}</div><div class="db-tools"><label class="db-search">${ico("search", 15)}<input id="task-search" value="${esc(state.ui.taskQuery || "")}" placeholder="Filter tasks…" aria-label="Search tasks" /></label><label class="filter-select">${ico("filter", 14)}<select data-action="task-filter" aria-label="Filter tasks"><option value="all" ${state.ui.taskFilter === "all" ? "selected" : ""}>All tasks</option><option value="open" ${state.ui.taskFilter === "open" ? "selected" : ""}>Open</option><option value="done" ${state.ui.taskFilter === "done" ? "selected" : ""}>Complete</option><option value="overdue" ${state.ui.taskFilter === "overdue" ? "selected" : ""}>Overdue</option></select></label><label class="filter-select sort-select">${ico("sort", 14)}<select data-action="task-sort" aria-label="Sort tasks"><option value="due" ${state.ui.taskSort === "due" ? "selected" : ""}>Due date</option><option value="priority" ${state.ui.taskSort === "priority" ? "selected" : ""}>Priority</option><option value="status" ${state.ui.taskSort === "status" ? "selected" : ""}>Status</option><option value="title" ${state.ui.taskSort === "title" ? "selected" : ""}>Name</option></select></label><button class="icon-button" data-action="export-csv" title="Export tasks as CSV">${ico("download", 16)}</button></div></div>
    <section class="database-view-panel">${viewContent}</section>
    <div class="database-footer"><span>${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}</span><span>·</span><button data-action="new-task">Add a task ${ico("plus", 13)}</button><span class="footer-spacer"></span><span>Changes are saved on this device</span></div>
  </main>`;
}
function renderTemplates() {
  const templates = [
    { id: "project", icon: "🚀", name: "Project brief", category: "PROJECTS", desc: "Give a new idea a clear goal, a plan, and a place to grow.", color: "template-lavender", blocks: [newBlock("callout", "A clear brief helps everyone move in the same direction.", { emoji: "🎯" }), newBlock("h2", "The goal"), newBlock("paragraph", "What are we trying to make possible?"), newBlock("h2", "Why now?"), newBlock("paragraph", "What changed, and who does this help?"), newBlock("h2", "Milestones"), newBlock("todo", "First milestone", { checked: false }), newBlock("todo", "Review and share", { checked: false })] },
    { id: "meeting", icon: "🗓️", name: "Meeting notes", category: "TEAM", desc: "Capture the conversation, decisions, and what happens next.", color: "template-peach", blocks: [newBlock("callout", "Date · Attendees · Context", { emoji: "🗒️" }), newBlock("h2", "Agenda"), newBlock("bullet", "Add an agenda item"), newBlock("h2", "Notes"), newBlock("paragraph", "Capture the important parts of the conversation."), newBlock("h2", "Decisions & next steps"), newBlock("todo", "Add an action item", { checked: false })] },
    { id: "weekly", icon: "🌱", name: "Weekly reset", category: "PERSONAL", desc: "Look back at the week and make a little room for the next one.", color: "template-sage", blocks: [newBlock("h2", "What went well?"), newBlock("paragraph", ""), newBlock("h2", "What needs attention?"), newBlock("todo", "One small thing I can finish", { checked: false }), newBlock("h2", "Next week’s focus"), newBlock("number", ""), newBlock("number", "") ] },
    { id: "wiki", icon: "📚", name: "Team wiki", category: "KNOWLEDGE", desc: "A helpful home for the things your team needs to find again.", color: "template-blue", blocks: [newBlock("paragraph", "Welcome. Keep this page clear, current, and easy to scan."), newBlock("h2", "Start here"), newBlock("bullet", "How we work"), newBlock("bullet", "People & roles"), newBlock("bullet", "Useful links"), newBlock("h2", "The details"), newBlock("paragraph", "Add the context people are likely to need."), newBlock("callout", "Choose a page owner to keep this guide up to date.", { emoji: "✨" })] },
  ];
  return `<main class="templates-content page-content"><div class="templates-heading"><div class="eyebrow">A GOOD PLACE TO BEGIN</div><h1>Templates</h1><p>Start with a little structure. Make it yours as you go.</p></div><div class="template-filter-row"><span>Featured</span><span class="template-filter-dot">·</span><span>For you</span><span class="template-filter-dot">·</span><span>Team</span></div><div class="template-grid">${templates.map((template, i) => `<article class="template-card ${template.color}"><div class="template-card-art"><span>${template.icon}</span><div class="template-art-lines"><i></i><i></i><i></i></div></div><div class="template-card-content"><span class="template-category">${template.category}</span><h2>${template.name}</h2><p>${template.desc}</p><button class="button button-quiet" data-action="use-template" data-template="${template.id}">Use template ${ico("arrow", 14)}</button></div></article>`).join("")}</div><div class="template-note"><span>✦</span><span>Templates are just a starting point. Every page can be changed, rearranged, or made entirely your own.</span></div></main>`;
}
function renderSettings() {
  const pageCount = state.pages.length; const taskCount = state.tasks.length;
  return `<main class="settings-content page-content"><div class="settings-heading"><div class="eyebrow">MAKE IT FEEL LIKE YOURS</div><h1>Settings</h1><p>Small preferences for your Pagecraft workspace.</p></div>
    <section class="settings-section"><div class="settings-section-title"><div><h2>Account</h2><p>Your name is shown in this browser only.</p></div></div><label class="settings-row"><span class="settings-avatar">${esc(state.profile.initials)}</span><span class="settings-row-copy"><strong>Display name</strong><small>Personalize your workspace</small></span><input id="profile-name" class="settings-text-input" value="${esc(state.profile.name)}" maxlength="60" /></label></section>
    <section class="settings-section"><div class="settings-section-title"><div><h2>Appearance</h2><p>Choose a comfortable look for your workspace.</p></div></div><div class="appearance-options"><button class="appearance-card ${state.theme === "light" ? "selected" : ""}" data-action="set-theme" data-theme="light"><span class="appearance-preview light-preview"><i></i><i></i><b></b></span><strong>Light</strong>${state.theme === "light" ? `<span class="appearance-check">${ico("check", 13)}</span>` : ""}</button><button class="appearance-card ${state.theme === "dark" ? "selected" : ""}" data-action="set-theme" data-theme="dark"><span class="appearance-preview dark-preview"><i></i><i></i><b></b></span><strong>Dark</strong>${state.theme === "dark" ? `<span class="appearance-check">${ico("check", 13)}</span>` : ""}</button></div><div class="appearance-preferences"><button class="preference-row" data-action="toggle-setting" data-key="compact"><span><strong>Compact density</strong><small>Tighter spacing in lists and tables</small></span><span class="toggle-switch ${state.settings.compact ? "on" : ""}"><i></i></span></button><button class="preference-row" data-action="toggle-setting" data-key="fullWidth"><span><strong>Full-width pages</strong><small>Give document pages more room</small></span><span class="toggle-switch ${state.settings.fullWidth ? "on" : ""}"><i></i></span></button></div></section>
    <section class="settings-section"><div class="settings-section-title"><div><h2>Your data</h2><p>Workspace content is stored in this browser, not in a cloud account.</p></div></div><div class="settings-row"><span class="settings-row-icon">${ico("download", 16)}</span><span class="settings-row-copy"><strong>Export workspace</strong><small>${pageCount} pages · ${taskCount} tasks · JSON backup</small></span><button class="button button-quiet" data-action="export-workspace">Download backup</button></div><div class="settings-row"><span class="settings-row-icon">${ico("upload", 16)}</span><span class="settings-row-copy"><strong>Restore a backup</strong><small>Replace this browser’s workspace from a JSON file</small></span><button class="button button-quiet" data-action="import-workspace">Choose file</button></div><div class="settings-row danger-row"><span class="settings-row-icon">${ico("trash", 16)}</span><span class="settings-row-copy"><strong>Reset sample workspace</strong><small>Restore the original example pages and tasks</small></span><button class="button button-danger-quiet" data-action="reset-workspace">Reset</button></div></section>
    <section class="settings-section about-section"><div class="about-mark">P</div><div><h2>Pagecraft</h2><p>An independent workspace prototype. This public demo saves your edits to your current browser.</p><button class="text-button" data-action="share">About storage & sharing ${ico("arrow", 14)}</button></div><span class="version-label">EARLY ACCESS</span></section>
  </main>`;
}
function renderTrash() {
  return `<main class="trash-content page-content"><div class="eyebrow">RECOVER A PAGE</div><h1>Trash</h1><p class="section-intro">Deleted pages stay here until you restore or remove them.</p>${state.trash.length ? `<div class="trash-list">${state.trash.map(item => `<div class="trash-row"><span class="tree-icon">${esc(item.page.icon || "📄")}</span><span class="trash-title"><strong>${esc(item.page.title)}</strong><small>Deleted ${new Date(item.deletedAt).toLocaleDateString()}</small></span><button class="button button-quiet" data-action="restore-page" data-id="${esc(item.page.id)}">Restore</button><button class="icon-button" data-action="purge-page" data-id="${esc(item.page.id)}" aria-label="Delete permanently">${ico("trash", 15)}</button></div>`).join("")}</div>` : `<div class="empty-state trash-empty"><span class="empty-icon">${ico("trash", 23)}</span><strong>Your trash is empty</strong><p>Pages you delete will show up here.</p></div>`}</main>`;
}
function renderInbox() {
  const items = state.tasks.filter(task => task.status !== "Done").slice(0, 5);
  return `<main class="inbox-content page-content"><div class="eyebrow">YOUR WORKSPACE, AT A GLANCE</div><h1>Inbox</h1><p class="section-intro">A quick look at the work that could use your attention.</p><div class="inbox-card"><div class="inbox-card-head"><span class="inbox-icon">${ico("comment", 18)}</span><div><strong>Open tasks</strong><small>${items.length} still moving</small></div><button class="link-button" data-action="navigate" data-id="tasks">Go to database ${ico("arrow", 14)}</button></div>${items.map(task => `<button class="upcoming-row" data-action="edit-task" data-id="${esc(task.id)}"><span class="task-empty"></span><span class="upcoming-name">${esc(task.title)}</span><span class="status-select status-${task.status.toLowerCase().replaceAll(" ", "-")} status-select-compact">${esc(task.status)}</span><span class="upcoming-date">${relativeDate(task.due)}</span></button>`).join("")}</div><div class="inbox-note"><span>✦</span> This is a local workspace. Updates and reminders from other people need cloud sync.</div></main>`;
}
function renderContent() {
  const id = state.ui.activePageId;
  if (id === "home") return renderHome();
  if (id === "tasks") return renderDatabase();
  if (id === "templates") return renderTemplates();
  if (id === "settings") return renderSettings();
  if (id === "trash") return renderTrash();
  if (id === "inbox") return renderInbox();
  const page = pageById(id);
  return page ? renderDoc(page) : renderHome();
}

function slashMenu() {
  const options = [["paragraph", "Paragraph", "Aa", "Plain text"], ["h1", "Heading 1", "H1", "Big section heading"], ["h2", "Heading 2", "H2", "Medium section heading"], ["h3", "Heading 3", "H3", "Small section heading"], ["bullet", "Bulleted list", "•", "Simple list of items"], ["number", "Numbered list", "1.", "Ordered list of items"], ["todo", "To-do list", "☑", "Track a task"], ["callout", "Callout", "✦", "Highlight a helpful idea"], ["quote", "Quote", "❝", "Give a quote some room"], ["code", "Code", "</>", "Capture a code snippet"], ["divider", "Divider", "—", "Separate sections"]];
  return `<div class="command-menu"><div class="command-menu-heading">TURN INTO</div>${options.map(([type, name, glyph, desc]) => `<button class="command-option" data-action="insert-block" data-type="${type}"><span class="command-glyph">${glyph}</span><span><strong>${name}</strong><small>${desc}</small></span></button>`).join("")}</div>`;
}
function searchResults(query) {
  const q = (query || "").toLowerCase().trim();
  const pages = state.pages.filter(page => `${page.title} ${(page.blocks || []).map(block => block.content).join(" ")}`.toLowerCase().includes(q)).slice(0, 8);
  const tasks = state.tasks.filter(task => `${task.title} ${task.notes || ""} ${(task.tags || []).join(" ")}`.toLowerCase().includes(q)).slice(0, 5);
  if (!q) return `<div class="search-empty-hint"><span class="search-hint-icon">⌕</span><strong>Find your way back to an idea</strong><p>Search page titles, notes, and tasks.</p></div>`;
  return `${pages.length ? `<div class="search-result-label">PAGES</div>${pages.map(page => `<button class="search-result" data-action="navigate" data-id="${esc(page.id)}"><span class="search-result-icon">${esc(page.icon || "📄")}</span><span><strong>${esc(page.title)}</strong><small>${esc(page.teamspace || "Private")}</small></span><span class="search-result-kind">Page</span></button>`).join("")}` : ""}${tasks.length ? `<div class="search-result-label">TASKS</div>${tasks.map(task => `<button class="search-result" data-action="edit-task" data-id="${esc(task.id)}"><span class="search-result-icon task-search-icon">${ico("check", 14)}</span><span><strong>${esc(task.title)}</strong><small>${esc(task.status)} · ${esc(task.priority)}</small></span><span class="search-result-kind">Task</span></button>`).join("")}` : ""}${!pages.length && !tasks.length ? `<div class="search-no-results">No matches yet. Try a different word.</div>` : ""}`;
}
function modalShell(title, body, actions = "", extra = "") {
  return `<div class="modal-backdrop" data-action="close-modal"><section class="modal ${extra}" role="dialog" aria-modal="true" aria-label="${esc(title)}" data-modal-content><header class="modal-header"><h2>${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Close">${ico("close", 17)}</button></header><div class="modal-body">${body}</div>${actions ? `<footer class="modal-actions">${actions}</footer>` : ""}</section></div>`;
}
function renderModal() {
  const modal = state.ui.modal;
  if (!modal) return "";
  if (modal.kind === "slash") return `<div class="popover-backdrop" data-action="close-modal"><div data-modal-content>${slashMenu()}</div></div>`;
  if (modal.kind === "search") return `<div class="modal-backdrop search-backdrop" data-action="close-modal"><section class="search-modal" role="dialog" aria-modal="true" aria-label="Quick find" data-modal-content><label class="search-modal-input">${ico("search", 19)}<input id="global-search" placeholder="Search your workspace…" autocomplete="off" /><kbd>ESC</kbd></label><div class="search-results" id="search-results">${searchResults("")}</div><div class="search-modal-footer"><span>↑↓ to navigate</span><span><kbd>↵</kbd> to open</span><span class="search-modal-tip">All data stays in this browser</span></div></section></div>`;
  if (modal.kind === "create-page") {
    const parent = modal.parentId ? pageById(modal.parentId) : null;
    return modalShell("Create a page", `<label class="form-label">Page title<input id="new-page-title" class="form-input" placeholder="Untitled page" maxlength="140" value="${esc(modal.title || "")}" /></label><label class="form-label">Location<select id="new-page-team" class="form-input"><option ${!parent && modal.teamspace === "Private" ? "selected" : ""}>Private</option>${(state.teamspaces || ["Product", "Design"]).map(team => `<option ${modal.teamspace === team ? "selected" : ""}>${esc(team)}</option>`).join("")}</select></label>${parent ? `<p class="form-note">This page will live inside <strong>${esc(parent.title)}</strong>.</p>` : ""}`, `<button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="submit-create-page">Create page ${ico("arrow", 14)}</button>`);
  }
  if (modal.kind === "task") {
    const task = modal.id ? state.tasks.find(item => item.id === modal.id) : { title: "", status: modal.status || "Not started", priority: "Medium", due: isoDay(2), owner: state.profile.name, tags: [], notes: "" };
    if (!task) return "";
    return modalShell(modal.id ? "Edit task" : "New task", `<label class="form-label">Task name<input id="task-title" class="form-input task-title-input" maxlength="180" value="${esc(task.title)}" placeholder="Name this task" /></label><div class="form-two-col"><label class="form-label">Status<select id="task-status-input" class="form-input">${statusNames.map(status => `<option ${task.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></label><label class="form-label">Priority<select id="task-priority-input" class="form-input">${priorities.map(priority => `<option ${task.priority === priority ? "selected" : ""}>${priority}</option>`).join("")}</select></label></div><div class="form-two-col"><label class="form-label">Due date<input id="task-due-input" class="form-input" type="date" value="${esc(task.due || "")}" /></label><label class="form-label">Owner<input id="task-owner-input" class="form-input" maxlength="60" value="${esc(task.owner || "")}" /></label></div><label class="form-label">Notes<textarea id="task-notes-input" class="form-input form-textarea" rows="3" placeholder="A little context helps…">${esc(task.notes || "")}</textarea></label>`, `${modal.id ? `<button class="button button-danger-quiet" data-action="delete-task" data-id="${esc(modal.id)}">Delete task</button>` : ""}<span class="modal-action-spacer"></span><button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="save-task" data-id="${esc(modal.id || "")}">Save task</button>`);
  }
  if (modal.kind === "comments") {
    const page = activePage(); const comments = page?.comments || [];
    return `<div class="drawer-backdrop" data-action="close-modal"><aside class="side-drawer" role="dialog" aria-modal="true" aria-label="Comments" data-modal-content><header class="drawer-header"><div><span class="eyebrow">PAGE DISCUSSION</span><h2>Comments</h2></div><button class="icon-button" data-action="close-modal" aria-label="Close">${ico("close", 17)}</button></header><div class="drawer-content">${comments.length ? comments.map(comment => `<article class="comment-item"><span class="avatar comment-avatar">${esc(comment.initials || "SR")}</span><div><div class="comment-meta"><strong>${esc(comment.author || "You")}</strong><time>${new Date(comment.createdAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time></div><p>${esc(comment.text)}</p></div></article>`).join("") : `<div class="empty-state comment-empty"><span class="empty-icon">${ico("comment", 21)}</span><strong>Start a conversation</strong><p>Leave a note for yourself or capture a thought about this page.</p></div>`}</div><div class="comment-compose"><textarea id="comment-input" rows="3" placeholder="Add a comment…"></textarea><button class="button button-primary" data-action="add-comment">Comment ${ico("arrow", 14)}</button><small>Comments are saved in this browser only.</small></div></aside></div>`;
  }
  if (modal.kind === "history") {
    const page = activePage(); const history = page?.history || [];
    return modalShell("Page history", `<p class="form-note">Snapshots are created before editing sessions. Restoring one replaces this page’s current content.</p>${history.length ? `<div class="history-list">${history.map(version => `<div class="history-row"><span class="history-icon">${ico("clock", 16)}</span><span><strong>${esc(version.title || "Untitled")}</strong><small>${new Date(version.savedAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} · ${version.blocks?.length || 0} blocks</small></span><button class="button button-quiet" data-action="restore-version" data-id="${esc(version.id)}">Restore</button></div>`).join("")}</div>` : `<div class="empty-state history-empty"><span class="empty-icon">${ico("clock", 21)}</span><strong>No earlier versions yet</strong><p>Start editing and snapshots will appear here.</p></div>`}`, `<button class="button button-quiet" data-action="close-modal">Close</button>`);
  }
  if (modal.kind === "share") return modalShell("Share this page", `<div class="share-status"><span class="share-lock">${ico("settings", 17)}</span><div><strong>Private to this browser</strong><p>This demo stores pages on your device. A link by itself can’t share page contents across accounts or devices.</p></div></div><div class="share-export-options"><button class="share-export" data-action="export-page"><span>${ico("download", 16)}</span><span><strong>Export this page</strong><small>Download a Markdown copy</small></span>${ico("arrow", 14)}</button><button class="share-export" data-action="export-workspace"><span>${ico("grid", 16)}</span><span><strong>Back up the workspace</strong><small>Download pages and tasks as JSON</small></span>${ico("arrow", 14)}</button></div><p class="form-note">Live sharing and collaboration need sign-in and cloud storage. They aren’t enabled in this release.</p>`, `<button class="button button-primary" data-action="close-modal">Got it</button>`);
  if (modal.kind === "page-menu") {
    const page = pageById(modal.id); if (!page) return "";
    return `<div class="popover-backdrop" data-action="close-modal"><div class="context-menu" role="menu" data-modal-content><div class="context-menu-title">${esc(page.icon || "📄")} ${esc(page.title)}</div><button data-action="toggle-favorite" data-id="${esc(page.id)}">${ico("star", 15)} ${state.favorites.includes(page.id) ? "Remove from favorites" : "Add to favorites"}</button>${page.kind !== "database" ? `<button data-action="duplicate-page" data-id="${esc(page.id)}">${ico("page", 15)} Duplicate</button>` : ""}<button data-action="copy-page-title" data-id="${esc(page.id)}">${ico("link", 15)} Copy page title</button>${page.id !== "tasks" ? `<button class="danger-context" data-action="confirm-delete-page" data-id="${esc(page.id)}">${ico("trash", 15)} Move to trash</button>` : ""}</div></div>`;
  }
  if (modal.kind === "confirm-delete") return modalShell("Move page to trash?", `<p class="form-note">“${esc(findPageTitle(modal.id))}” will be moved to your trash. You can restore it later.</p>`, `<button class="button button-quiet" data-action="close-modal">Keep page</button><button class="button button-danger" data-action="delete-page" data-id="${esc(modal.id)}">Move to trash</button>`);
  if (modal.kind === "icon-picker") {
    const icons = ["✦", "📄", "📝", "📚", "🎯", "🚀", "🗒️", "📌", "💡", "🌱", "🎨", "🧠", "🗓️", "⭐", "🔖", "🧭"];
    return `<div class="popover-backdrop" data-action="close-modal"><div class="icon-picker" role="dialog" aria-label="Choose page icon" data-modal-content><div class="icon-picker-title">Choose an icon</div><div class="icon-grid">${icons.map(icon => `<button data-action="set-page-icon" data-icon="${esc(icon)}" aria-label="Use ${esc(icon)}">${icon}</button>`).join("")}</div></div></div>`;
  }
  if (modal.kind === "tag") return modalShell("Add a tag", `<label class="form-label">Tag name<input id="new-tag-input" class="form-input" maxlength="32" placeholder="e.g. Research" /></label>`, `<button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="save-tag">Add tag</button>`);
  if (modal.kind === "category") return modalShell("Page type", `<label class="form-label">Category<input id="category-input" class="form-input" value="${esc(activePage()?.properties?.category || "")}" maxlength="40" placeholder="e.g. Planning" /></label>`, `<button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="save-category">Save</button>`);
  if (modal.kind === "user-menu" || modal.kind === "workspace-menu") return `<div class="popover-backdrop" data-action="close-modal"><div class="context-menu user-context" role="menu" data-modal-content><div class="context-menu-title">${modal.kind === "workspace-menu" ? "Pagecraft workspace" : esc(state.profile.name)}</div><button data-action="navigate" data-id="settings">${ico("settings", 15)} Workspace settings</button><button data-action="export-workspace">${ico("download", 15)} Export workspace</button><button data-action="share">${ico("external", 15)} About this demo</button></div></div>`;
  if (modal.kind === "reset") return modalShell("Restore the sample workspace?", `<p class="form-note">This replaces the pages and tasks saved in this browser with the original sample workspace. Export a JSON backup first if you want to keep your current changes.</p>`, `<button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-danger" data-action="confirm-reset">Restore sample workspace</button>`);
  if (modal.kind === "teamspace") return modalShell("Create a teamspace", `<label class="form-label">Teamspace name<input id="teamspace-name" class="form-input" maxlength="40" placeholder="e.g. Marketing" /></label><p class="form-note">Teamspaces organize pages in your local workspace. This demo does not invite other people.</p>`, `<button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="save-teamspace">Create</button>`);
  if (modal.kind === "page-cover") return `<div class="popover-backdrop" data-action="close-modal"><div class="context-menu cover-menu" data-modal-content><div class="context-menu-title">Page cover</div>${["lavender", "peach", "blue", "sage", "sand"].map(color => `<button data-action="set-cover" data-cover="${color}"><span class="cover-swatch cover-${color}"></span>${color[0].toUpperCase() + color.slice(1)}</button>`).join("")}<button data-action="set-cover" data-cover="none">Remove cover</button></div></div>`;
  if (modal.kind === "block-menu") {
    const page = activePage(); const block = page?.blocks.find(item => item.id === modal.id); if (!block) return "";
    return `<div class="popover-backdrop" data-action="close-modal"><div class="context-menu" role="menu" data-modal-content><div class="context-menu-title">Block options</div><button data-action="block-to" data-id="${esc(block.id)}" data-type="paragraph">${ico("page", 15)} Turn into paragraph</button><button data-action="block-to" data-id="${esc(block.id)}" data-type="todo">${ico("check", 15)} Turn into to-do</button><button data-action="block-to" data-id="${esc(block.id)}" data-type="callout">${ico("spark", 15)} Turn into callout</button><button data-action="delete-block" data-id="${esc(block.id)}" class="danger-context">${ico("trash", 15)} Delete block</button></div></div>`;
  }
  if (modal.kind === "database-menu") return `<div class="popover-backdrop" data-action="close-modal"><div class="context-menu" role="menu" data-modal-content><div class="context-menu-title">Projects & tasks</div><button data-action="export-csv">${ico("download", 15)} Export as CSV</button><button data-action="new-task">${ico("plus", 15)} Add a task</button><button data-action="share">${ico("external", 15)} About storage</button></div></div>`;
  return "";
}

function render() {
  document.documentElement.dataset.theme = state.theme || "light";
  document.body.classList.toggle("compact-mode", !!state.settings.compact);
  app.innerHTML = `<div class="app-shell ${state.ui.sidebarCollapsed ? "sidebar-is-collapsed" : ""} ${state.settings.fullWidth ? "full-width-mode" : ""}">${renderSidebar()}<section class="main-shell">${renderTopbar()}${renderContent()}</section>${renderModal()}<div class="toast-anchor" aria-live="polite"></div></div>`;
  if (state.ui.modal?.kind === "search") document.querySelector("#global-search")?.focus();
}

function createPage(title = "Untitled", teamspace = "Private", parentId = null, source = null) {
  const page = source ? clone(source) : { blocks: [newBlock("paragraph", "")], properties: { status: "Draft", category: "Notes", tags: [] }, comments: [], history: [] };
  page.id = uid("page"); page.title = title; page.icon = page.icon || "📄"; page.parentId = parentId; page.teamspace = teamspace; page.kind = page.kind || "doc"; page.createdAt = stamp(); page.updatedAt = stamp(); page.cover = source?.cover || null; page.comments = []; page.history = [];
  state.pages.push(page); state.ui.activePageId = page.id; state.ui.modal = null; persist(); render(); setTimeout(() => document.querySelector(".page-title-input")?.focus(), 0); toast("Page created");
}
function createFromTemplate(id) {
  const templates = {
    project: { icon: "🚀", title: "Project brief", category: "Planning", blocks: [newBlock("callout", "A clear brief helps everyone move in the same direction.", { emoji: "🎯" }), newBlock("h2", "The goal"), newBlock("paragraph", "What are we trying to make possible?"), newBlock("h2", "Why now?"), newBlock("paragraph", "What changed, and who does this help?"), newBlock("h2", "Milestones"), newBlock("todo", "First milestone", { checked: false }), newBlock("todo", "Review and share", { checked: false })] },
    meeting: { icon: "🗓️", title: "Meeting notes", category: "Meetings", blocks: [newBlock("callout", `Date · ${new Date().toLocaleDateString()}`, { emoji: "🗒️" }), newBlock("h2", "Agenda"), newBlock("bullet", "Add an agenda item"), newBlock("h2", "Notes"), newBlock("paragraph", "Capture the important parts of the conversation."), newBlock("h2", "Decisions & next steps"), newBlock("todo", "Add an action item", { checked: false })] },
    weekly: { icon: "🌱", title: "Weekly reset", category: "Personal", blocks: [newBlock("h2", "What went well?"), newBlock("paragraph", ""), newBlock("h2", "What needs attention?"), newBlock("todo", "One small thing I can finish", { checked: false }), newBlock("h2", "Next week’s focus"), newBlock("number", ""), newBlock("number", "")] },
    wiki: { icon: "📚", title: "Team wiki", category: "Knowledge", blocks: [newBlock("paragraph", "Welcome. Keep this page clear, current, and easy to scan."), newBlock("h2", "Start here"), newBlock("bullet", "How we work"), newBlock("bullet", "People & roles"), newBlock("bullet", "Useful links"), newBlock("h2", "The details"), newBlock("paragraph", "Add the context people are likely to need."), newBlock("callout", "Choose a page owner to keep this guide up to date.", { emoji: "✨" })] },
  };
  const template = templates[id]; if (!template) return;
  const page = { id: uid("page"), title: template.title, icon: template.icon, parentId: null, teamspace: "Private", kind: "doc", createdAt: stamp(), updatedAt: stamp(), cover: null, properties: { status: "Draft", category: template.category, tags: [] }, comments: [], history: [], blocks: template.blocks };
  state.pages.push(page); state.ui.activePageId = page.id; state.ui.modal = null; persist(); render(); toast(`${template.title} added to Private`);
}
function addTask(status = "Not started") {
  state.ui.modal = { kind: "task", status, isNew: true }; render(); setTimeout(() => document.querySelector("#task-title")?.focus(), 0);
}
function saveTask(id) {
  const title = document.querySelector("#task-title")?.value.trim();
  if (!title) { document.querySelector("#task-title")?.focus(); toast("Add a name for this task first"); return; }
  let task = id ? state.tasks.find(item => item.id === id) : null;
  if (!task) { task = { id: uid("task"), tags: [] }; state.tasks.unshift(task); }
  task.title = title; task.status = document.querySelector("#task-status-input")?.value || "Not started"; task.priority = document.querySelector("#task-priority-input")?.value || "Medium"; task.due = document.querySelector("#task-due-input")?.value || ""; task.owner = document.querySelector("#task-owner-input")?.value.trim() || "Unassigned"; task.notes = document.querySelector("#task-notes-input")?.value.trim() || "";
  state.ui.modal = null; persist(); render(); toast(id ? "Task updated" : "Task added");
}
function insertBlock(type) {
  const page = activePage(); if (!page) return;
  const after = state.ui.modal?.afterId;
  const block = newBlock(type === "callout" ? "callout" : type, "", type === "callout" ? { emoji: "💡" } : type === "todo" ? { checked: false } : {});
  const at = page.blocks.findIndex(item => item.id === after);
  page.blocks.splice(at >= 0 ? at + 1 : page.blocks.length, 0, block); state.ui.modal = null; updatePage(page); render(); setTimeout(() => document.querySelector(`[data-block-id="${block.id}"]`)?.focus(), 0);
}
function downloadFile(name, content, type = "text/plain") {
  const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = name; anchor.click(); URL.revokeObjectURL(url);
}
function exportWorkspace() { flushSave(); const backup = clone(state); backup.ui = { ...backup.ui, modal: null, slashFor: null }; downloadFile("pagecraft-workspace.json", JSON.stringify(backup, null, 2), "application/json"); toast("Workspace backup downloaded"); }
function markdownPage(page) {
  const lines = [`# ${page.title || "Untitled"}`, ""];
  for (const block of page.blocks || []) {
    const text = (block.content || "").trim();
    if (block.type === "divider") lines.push("---", "");
    else if (block.type === "h1") lines.push(`# ${text}`, ""); else if (block.type === "h2") lines.push(`## ${text}`, ""); else if (block.type === "h3") lines.push(`### ${text}`, "");
    else if (block.type === "bullet") lines.push(`- ${text}`); else if (block.type === "number") lines.push(`1. ${text}`); else if (block.type === "todo") lines.push(`- [${block.checked ? "x" : " "}] ${text}`); else if (block.type === "quote") lines.push(`> ${text}`, ""); else if (block.type === "code") lines.push("```", text, "```", ""); else if (block.type === "callout") lines.push(`> ${block.emoji || "💡"} ${text}`, ""); else lines.push(text, "");
  }
  return lines.join("\n");
}
function exportPage() { const page = activePage(); if (!page) return; downloadFile(`${(page.title || "page").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page"}.md`, markdownPage(page), "text/markdown"); toast("Markdown page downloaded"); }
function exportCsv() {
  const quote = value => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const rows = [["Name", "Status", "Priority", "Due date", "Owner", "Tags", "Notes"], ...state.tasks.map(task => [task.title, task.status, task.priority, task.due, task.owner, (task.tags || []).join("; "), task.notes])];
  downloadFile("pagecraft-tasks.csv", rows.map(row => row.map(quote).join(",")).join("\r\n"), "text/csv"); toast("Tasks exported as CSV");
}
function importWorkspace() { const input = document.createElement("input"); input.type = "file"; input.accept = "application/json,.json"; input.onchange = async () => { const file = input.files?.[0]; if (!file) return; try { const data = JSON.parse(await file.text()); if (data?.version !== 1 || !Array.isArray(data.pages) || !Array.isArray(data.tasks)) throw new Error("The backup format is not recognized."); state = data; state.ui = { ...seedState().ui, ...(data.ui || {}), activePageId: "home", modal: null, slashFor: null }; persist(); render(); toast("Workspace restored"); } catch (error) { toast(error.message || "Could not read that backup"); } }; input.click(); }
function taskById(id) { return state.tasks.find(task => task.id === id); }
function navToPage(id) { state.ui.modal = null; if (id === "inbox") state.ui.activePageId = "inbox"; else state.ui.activePageId = pageById(id) || ["tasks", "templates", "settings", "trash"].includes(id) ? id : "home"; persist(); render(); }
function addAfter(blockId) { state.ui.modal = { kind: "slash", afterId: blockId }; render(); }
function activateModal(kind, args = {}) { state.ui.modal = { kind, ...args }; render(); }
function toggleFavorite(id) { state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [id, ...state.favorites]; state.ui.modal = null; persist(); render(); toast(state.favorites.includes(id) ? "Added to favorites" : "Removed from favorites"); }
function duplicatePage(id) { const page = pageById(id); if (!page) return; const copy = clone(page); copy.id = uid("page"); copy.title = `${page.title} copy`; copy.createdAt = stamp(); copy.updatedAt = stamp(); copy.parentId = page.parentId; copy.history = []; copy.comments = []; copy.blocks = (copy.blocks || []).map(block => ({ ...block, id: uid("block") })); state.pages.push(copy); state.ui.activePageId = copy.id; state.ui.modal = null; persist(); render(); toast("Page duplicated"); }
function moveToTrash(id) { const index = state.pages.findIndex(page => page.id === id); if (index < 0) return; const [page] = state.pages.splice(index, 1); state.trash.unshift({ page, deletedAt: stamp() }); state.favorites = state.favorites.filter(fav => fav !== id); state.ui.activePageId = "home"; state.ui.modal = null; persist(); render(); toast("Page moved to trash"); }
function addNewTag() { const page = activePage(); const tag = document.querySelector("#new-tag-input")?.value.trim(); if (!page || !tag) return; page.properties ||= {}; page.properties.tags ||= []; if (!page.properties.tags.some(value => value.toLowerCase() === tag.toLowerCase())) page.properties.tags.push(tag); state.ui.modal = null; updatePage(page); render(); toast("Tag added"); }

function onClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action; const id = button.dataset.id; const modal = state.ui.modal;
  if (action === "close-modal") {
    const backdrop = button.matches(".modal-backdrop, .drawer-backdrop, .popover-backdrop");
    const directButton = button.tagName === "BUTTON";
    if ((backdrop && event.target === button) || directButton) { state.ui.modal = null; render(); }
    return;
  }
  if (action === "toggle-sidebar") { state.ui.sidebarCollapsed = !state.ui.sidebarCollapsed; render(); return; }
  if (action === "meeting-tab") { state.ui.meetingTab = button.dataset.tab || "summary"; persist(); render(); return; }
  if (action === "navigate") { navToPage(id); return; }
  if (action === "search") { activateModal("search"); return; }
  if (action === "create-page") { activateModal("create-page", { parentId: button.dataset.parent || null, teamspace: button.dataset.teamspace || "Private" }); return; }
  if (action === "submit-create-page") { const title = document.querySelector("#new-page-title")?.value.trim() || "Untitled"; createPage(title, document.querySelector("#new-page-team")?.value || "Private", modal?.parentId || null); return; }
  if (action === "new-task") { addTask(button.dataset.status || "Not started"); return; }
  if (action === "save-task") { saveTask(id || null); return; }
  if (action === "edit-task") { if (event.target.closest("select")) return; activateModal("task", { id }); return; }
  if (action === "delete-task") { state.tasks = state.tasks.filter(task => task.id !== id); state.ui.modal = null; persist(); render(); toast("Task deleted"); return; }
  if (action === "set-view") { state.ui.databaseView = button.dataset.view; persist(); render(); return; }
  if (action === "toggle-task") { const task = taskById(id); if (task) { task.status = task.status === "Done" ? "Not started" : "Done"; persist(); render(); } return; }
  if (action === "add-block") { addAfter(button.dataset.after || ""); return; }
  if (action === "insert-block") { insertBlock(button.dataset.type); return; }
  if (action === "block-menu") { activateModal("block-menu", { id }); return; }
  if (action === "block-to") { const block = activePage()?.blocks.find(item => item.id === id); if (block) { block.type = button.dataset.type; if (block.type === "todo") block.checked = false; if (block.type === "callout") block.emoji = "💡"; state.ui.modal = null; persist(); render(); } return; }
  if (action === "delete-block") { const page = activePage(); if (page) { page.blocks = page.blocks.filter(block => block.id !== id); state.ui.modal = null; updatePage(page); render(); } return; }
  if (action === "toggle-block") { const block = activePage()?.blocks.find(item => item.id === id); if (block) { block.checked = button.checked; updatePage(activePage()); button.closest(".block-row")?.classList.toggle("is-checked", block.checked); } return; }
  if (action === "page-menu") { event.stopPropagation(); activateModal("page-menu", { id }); return; }
  if (action === "toggle-favorite") { toggleFavorite(id); return; }
  if (action === "duplicate-page") { duplicatePage(id); return; }
  if (action === "copy-page-title") { navigator.clipboard?.writeText(findPageTitle(id)).then(() => toast("Page title copied")).catch(() => toast("Could not copy page title")); state.ui.modal = null; render(); return; }
  if (action === "confirm-delete-page") { activateModal("confirm-delete", { id }); return; }
  if (action === "delete-page") { moveToTrash(id); return; }
  if (action === "restore-page") { const item = state.trash.find(entry => entry.page.id === id); if (item) { state.pages.push(item.page); state.trash = state.trash.filter(entry => entry.page.id !== id); persist(); render(); toast("Page restored"); } return; }
  if (action === "purge-page") { state.trash = state.trash.filter(entry => entry.page.id !== id); persist(); render(); toast("Page deleted permanently"); return; }
  if (action === "favorite-page") { const page = activePage(); if (page) toggleFavorite(page.id); return; }
  if (action === "history") { activateModal("history"); return; }
  if (action === "restore-version") { const page = activePage(); const version = page?.history.find(item => item.id === id); if (page && version) { snapshotPage(page); page.title = version.title; page.icon = version.icon; page.blocks = clone(version.blocks); page.properties = clone(version.properties); page.updatedAt = stamp(); state.ui.modal = null; persist(); render(); toast("Earlier version restored"); } return; }
  if (action === "comments") { activateModal("comments"); return; }
  if (action === "add-comment") { const text = document.querySelector("#comment-input")?.value.trim(); const page = activePage(); if (!page || !text) return; page.comments ||= []; page.comments.push({ id: uid("comment"), text, author: state.profile.name || "You", initials: state.profile.initials || "SR", createdAt: stamp() }); updatePage(page); state.ui.modal = { kind: "comments" }; render(); return; }
  if (action === "share") { activateModal("share"); return; }
  if (action === "export-page") { exportPage(); state.ui.modal = null; render(); return; }
  if (action === "export-workspace") { exportWorkspace(); state.ui.modal = null; render(); return; }
  if (action === "export-csv") { exportCsv(); state.ui.modal = null; render(); return; }
  if (action === "import-workspace") { importWorkspace(); return; }
  if (action === "set-theme") { state.theme = button.dataset.theme; persist(); render(); toast(`${state.theme === "dark" ? "Dark" : "Light"} appearance enabled`); return; }
  if (action === "toggle-theme") { state.theme = state.theme === "dark" ? "light" : "dark"; persist(); render(); return; }
  if (action === "reset-workspace") { activateModal("reset"); return; }
  if (action === "confirm-reset") { state = seedState(); persist(); render(); toast("Sample workspace restored"); return; }
  if (action === "use-template") { createFromTemplate(button.dataset.template); return; }
  if (action === "icon-picker") { activateModal("icon-picker"); return; }
  if (action === "set-page-icon") { const page = activePage(); if (page) { page.icon = button.dataset.icon; updatePage(page); state.ui.modal = null; render(); } return; }
  if (action === "change-cover") { activateModal("page-cover"); return; }
  if (action === "set-cover") { const page = activePage(); if (page) { page.cover = button.dataset.cover === "none" ? null : button.dataset.cover; updatePage(page); state.ui.modal = null; render(); } return; }
  if (action === "edit-category") { activateModal("category"); return; }
  if (action === "save-category") { const page = activePage(); if (page) { page.properties ||= {}; page.properties.category = document.querySelector("#category-input")?.value.trim() || "Notes"; updatePage(page); state.ui.modal = null; render(); } return; }
  if (action === "add-tag") { activateModal("tag"); return; }
  if (action === "save-tag") { addNewTag(); return; }
  if (action === "user-menu") { activateModal("user-menu"); return; }
  if (action === "workspace-menu") { activateModal("workspace-menu"); return; }
  if (action === "create-teamspace") { activateModal("teamspace"); return; }
  if (action === "save-teamspace") { const name = document.querySelector("#teamspace-name")?.value.trim(); if (!name) return; state.teamspaces ||= []; if (state.teamspaces.some(team => team.toLowerCase() === name.toLowerCase())) { toast("That teamspace already exists"); return; } state.teamspaces.push(name); state.ui.modal = null; persist(); render(); toast(`Teamspace “${name}” created`); return; }
  if (action === "toggle-teamspace") { state.ui.collapsedTeamspaces ||= []; const team = button.dataset.team; state.ui.collapsedTeamspaces = state.ui.collapsedTeamspaces.includes(team) ? state.ui.collapsedTeamspaces.filter(item => item !== team) : [...state.ui.collapsedTeamspaces, team]; persist(); render(); return; }
  if (action === "toggle-setting") { const key = button.dataset.key; if (key in state.settings) { state.settings[key] = !state.settings[key]; persist(); render(); } return; }
  if (action === "calendar-prev") { state.ui.calendarOffset--; persist(); render(); return; }
  if (action === "calendar-next") { state.ui.calendarOffset++; persist(); render(); return; }
  if (action === "calendar-today") { state.ui.calendarOffset = 0; persist(); render(); return; }
  if (action === "database-menu") { activateModal("database-menu"); return; }
}

function onInput(event) {
  const target = event.target;
  if (target.id === "global-search") { const results = document.querySelector("#search-results"); if (results) results.innerHTML = searchResults(target.value); return; }
  if (target.id === "task-search") { state.ui.taskQuery = target.value; persist(); const position = target.selectionStart; render(); const next = document.querySelector("#task-search"); if (next) { next.focus(); next.setSelectionRange(position, position); } return; }
  if (target.matches(".page-title-input")) { const page = activePage(); if (!page) return; if (!editSessions.has(`title:${page.id}`)) { snapshotPage(page); editSessions.add(`title:${page.id}`); } page.title = target.value; page.updatedAt = stamp(); persist(); document.querySelectorAll(".crumb.is-current").forEach(el => { if (el.textContent !== target.value) el.textContent = target.value || "Untitled"; }); return; }
  if (target.matches("[data-block-id]")) {
    const page = activePage(); const block = page?.blocks.find(item => item.id === target.dataset.blockId); if (!page || !block) return;
    if (!editSessions.has(`block:${page.id}`)) { snapshotPage(page); editSessions.add(`block:${page.id}`); }
    block.content = target.innerText.replace(/\u00a0/g, " ").replace(/\n$/, ""); page.updatedAt = stamp(); persist(); return;
  }
  if (target.id === "profile-name") { state.profile.name = target.value; state.profile.initials = target.value.split(/\s+/).filter(Boolean).map(part => part[0]).join("").slice(0, 2).toUpperCase() || "SR"; persist(); document.querySelectorAll(".sidebar-user-label").forEach(el => { el.textContent = target.value; }); document.querySelectorAll(".avatar,.top-avatar,.settings-avatar").forEach(el => { el.textContent = state.profile.initials; }); return; }
}
function onChange(event) {
  const target = event.target;
  if (target.matches("[data-action='page-property']")) { const page = activePage(); if (page) { page.properties ||= {}; page.properties[target.dataset.key] = target.value; updatePage(page); } return; }
  if (target.matches("[data-action='task-filter']")) { state.ui.taskFilter = target.value; persist(); render(); return; }
  if (target.matches("[data-action='task-sort']")) { state.ui.taskSort = target.value; persist(); render(); return; }
  if (target.matches("[data-action='task-status']")) { const task = taskById(target.dataset.id); if (task) { task.status = target.value; persist(); const focusId = target.dataset.id; render(); document.querySelector(`[data-action='task-status'][data-id="${focusId}"]`)?.focus(); } return; }
}
function onFocusIn(event) {
  const target = event.target;
  if (target.matches("[data-block-id]")) { const page = activePage(); if (page && !editSessions.has(`block:${page.id}`)) snapshotPage(page); }
  if (target.matches(".page-title-input")) { const page = activePage(); if (page && !editSessions.has(`title:${page.id}`)) snapshotPage(page); }
}
function onFocusOut(event) {
  const target = event.target;
  if (target.matches("[data-block-id]")) { editSessions.delete(`block:${activePage()?.id}`); flushSave(); }
  if (target.matches(".page-title-input")) { editSessions.delete(`title:${activePage()?.id}`); flushSave(); }
}
function onKeyDown(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); activateModal("search"); return; }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") { event.preventDefault(); activateModal("create-page"); return; }
  if (event.key === "Escape" && state.ui.modal) { state.ui.modal = null; render(); return; }
  if (event.key === "Enter" && event.target.closest(".gallery-card[role='button']")) { event.preventDefault(); event.target.closest(".gallery-card[role='button']").click(); return; }
  if (event.key === "Enter" && event.target.id === "global-search") { const first = document.querySelector("#search-results [data-action='navigate'], #search-results [data-action='edit-task']"); if (first) { event.preventDefault(); first.click(); } return; }
  if (event.key === "Enter" && event.target.id === "new-page-title") { event.preventDefault(); document.querySelector("[data-action='submit-create-page']")?.click(); return; }
  if (event.key === "Enter" && event.target.matches("#new-tag-input,#category-input,#teamspace-name")) { event.preventDefault(); const action = event.target.id === "new-tag-input" ? "save-tag" : event.target.id === "category-input" ? "save-category" : "save-teamspace"; document.querySelector(`[data-action='${action}']`)?.click(); return; }
  if (event.target.matches("[data-block-id]") && event.key === "/" && event.target.innerText.trim() === "") { event.preventDefault(); addAfter(event.target.dataset.blockId); return; }
  if (event.target.matches("[data-block-id]") && event.key === "Enter" && !event.shiftKey) { event.preventDefault(); const page = activePage(); const current = page?.blocks.find(item => item.id === event.target.dataset.blockId); if (!page || !current) return; const newItem = newBlock(current.type === "todo" ? "todo" : "paragraph", "", current.type === "todo" ? { checked: false } : {}); const index = page.blocks.indexOf(current); page.blocks.splice(index + 1, 0, newItem); updatePage(page); render(); setTimeout(() => document.querySelector(`[data-block-id="${newItem.id}"]`)?.focus(), 0); }
}
function onDragStart(event) { const card = event.target.closest("[data-draggable-task]"); if (!card) return; event.dataTransfer?.setData("text/plain", card.dataset.draggableTask); if (event.dataTransfer) event.dataTransfer.effectAllowed = "move"; card.classList.add("is-dragging"); }
function onDragEnd(event) { event.target.closest("[data-draggable-task]")?.classList.remove("is-dragging"); document.querySelectorAll(".board-card-list.is-drop-target").forEach(el => el.classList.remove("is-drop-target")); }
function onDragOver(event) { const zone = event.target.closest("[data-drop-status]"); if (!zone) return; event.preventDefault(); zone.classList.add("is-drop-target"); }
function onDrop(event) { const zone = event.target.closest("[data-drop-status]"); if (!zone) return; event.preventDefault(); const id = event.dataTransfer?.getData("text/plain"); const task = taskById(id); if (task) { task.status = zone.dataset.dropStatus; persist(); render(); toast("Task moved"); } }

document.addEventListener("click", onClick);
document.addEventListener("input", onInput);
document.addEventListener("change", onChange);
document.addEventListener("focusin", onFocusIn);
document.addEventListener("focusout", onFocusOut);
document.addEventListener("keydown", onKeyDown);
document.addEventListener("dragstart", onDragStart);
document.addEventListener("dragend", onDragEnd);
document.addEventListener("dragover", onDragOver);
document.addEventListener("drop", onDrop);
window.addEventListener("beforeunload", flushSave);

render();
