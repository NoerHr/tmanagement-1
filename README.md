# tmanagement-1 — Task Management app (Design OS)

A task-management web app built with the Design OS process: Dashboard,
Task Board (table + kanban, approval inbox), Calendar, Notifications, and
Settings & Administration. The demo data is static JSON seed data
(`my-task-design/product/sections/*/data.json`).

The runnable app lives in `my-task-design/`. The repo root also holds
Marketing Board documentation (SRS, user flows, ERD, timeline).

## Stack

- Vite 7 + React 19 + TypeScript
- Tailwind CSS v4, Radix UI, React Router 7
- Verified with Node v24.22.1 / npm 10.9.4

## Run it

```bash
cd my-task-design
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

## Build

```bash
cd my-task-design
npm run build   # tsc -b && vite build
```

## Docs

- Product/design docs: `my-task-design/product/` and `my-task-design/docs/`
- The upstream Design OS product README is in `my-task-design/README.md`.
