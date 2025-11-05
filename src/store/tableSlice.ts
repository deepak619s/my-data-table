import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TableRow, Column } from "../types";
import { v4 as uuidv4 } from "uuid";

interface TableState {
  rows: TableRow[];
  columns: Column[];
  visibleColumns: string[];
  sortBy?: { key: string; dir: "asc" | "desc" } | null;
  searchQuery: string;
  pendingEdits: Record<string, Partial<TableRow>>; // for Save All / Cancel All
}

const defaultColumns: Column[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "age", label: "Age" },
  { key: "role", label: "Role" },
];

const initialState: TableState = {
  rows: [
    {
      id: uuidv4(),
      name: "Alice",
      email: "alice@example.com",
      age: 28,
      role: "Engineer",
    },
    {
      id: uuidv4(),
      name: "Bob",
      email: "bob@example.com",
      age: 34,
      role: "Manager",
    },
  ],
  columns: defaultColumns,
  visibleColumns: defaultColumns.map((c) => c.key),
  sortBy: null,
  searchQuery: "",
  pendingEdits: {},
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setRows(state, action: PayloadAction<TableRow[]>) {
      state.rows = action.payload;
    },
    addRow(state, action: PayloadAction<Partial<TableRow>>) {
      state.rows.unshift({ id: uuidv4(), ...action.payload } as TableRow);
    },
    updateRow(state, action: PayloadAction<TableRow>) {
      const idx = state.rows.findIndex((r) => r.id === action.payload.id);
      if (idx >= 0) state.rows[idx] = action.payload;
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.rows = state.rows.filter((r) => r.id !== action.payload);
      delete state.pendingEdits[action.payload];
    },
    setColumns(state, action: PayloadAction<Column[]>) {
      state.columns = action.payload;
    },
    setVisibleColumns(state, action: PayloadAction<string[]>) {
      state.visibleColumns = action.payload;
    },
    setSort(
      state,
      action: PayloadAction<{ key: string; dir: "asc" | "desc" } | null>
    ) {
      state.sortBy = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    bufferEdit(
      state,
      action: PayloadAction<{ id: string; changes: Partial<TableRow> }>
    ) {
      state.pendingEdits[action.payload.id] = {
        ...(state.pendingEdits[action.payload.id] || {}),
        ...action.payload.changes,
      };
    },
    applyAllEdits(state) {
      const edits = state.pendingEdits;
      Object.keys(edits).forEach((id) => {
        const idx = state.rows.findIndex((r) => r.id === id);
        if (idx >= 0)
          state.rows[idx] = { ...state.rows[idx], ...edits[id] } as TableRow;
      });
      state.pendingEdits = {};
    },
    discardAllEdits(state) {
      state.pendingEdits = {};
    },
  },
});

export const {
  setRows,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  setVisibleColumns,
  setSort,
  setSearch,
  bufferEdit,
  applyAllEdits,
  discardAllEdits,
} = tableSlice.actions;

export default tableSlice.reducer;
