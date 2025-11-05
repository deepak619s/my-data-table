# Dynamic Data Table Manager

## Overview

A Dynamic Data Table Manager built with Next.js (App Router), Redux Toolkit, Material UI, and TypeScript. This implements required features for a frontend interview assignment: dynamic columns, sorting, global search, pagination, CSV import/export, inline editing and a theme toggle.

## Features

- Table with default columns: Name, Email, Age, Role
- Sorting per column (ASC/DESC)
- Global search across all fields (debounced)
- Client-side pagination (10 rows/page)
- Manage Columns modal (add, show/hide columns)
- Persist column visibility and state using redux-persist (localStorage)
- Import CSV (PapaParse) with basic validation and error alerts
- Export CSV (visible columns only) via FileSaver
- Inline editing (double-click). Buffered edits + Save All / Cancel All
- Row actions: Edit, Delete (with confirmation)
- Theme toggle (Light / Dark), persisted to localStorage
- Responsive layout

## Quick start

1. `npm install`
2. `npm run dev`
3. Open http://localhost:3000

## Extensions you can add

- Column drag-and-drop reordering (react-beautiful-dnd)
- More robust CSV header mapping/validation
- Unit tests for Redux slice and components
