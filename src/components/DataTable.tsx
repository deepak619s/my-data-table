"use client";
import React, { useMemo, useState, useEffect } from "react";
import {
  Table,
  TableHead,
  TableRow as TR,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  TablePagination,
  IconButton,
  TextField,
  Box,
  Toolbar,
  Button,
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import {
  setSort,
  setSearch,
  updateRow,
  deleteRow,
  bufferEdit,
  applyAllEdits,
  discardAllEdits,
} from "../store/tableSlice";
import ManageColumnsModal from "./ManageColumnsModal";
import CSVControls from "./CSVControls";
import InlineEditor from "./InlineEditor";
import useDebouncedValue from "../hooks/useDebouncedValue";
import { TableRow as TRType } from "../types";

export default function DataTable() {
  const dispatch = useDispatch();
  const { rows, columns, visibleColumns, sortBy, searchQuery, pendingEdits } =
    useSelector((s: RootState) => s.table);
  const [page, setPage] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const debouncedSearch = useDebouncedValue(localSearch, 300);

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
    setPage(0);
  }, [debouncedSearch, dispatch]);

  const visibleCols = useMemo(
    () => columns.filter((c) => visibleColumns.includes(c.key)),
    [columns, visibleColumns]
  );

  const filtered = useMemo(() => {
    const q = (searchQuery || "").toLowerCase();
    let list = rows;
    if (q) {
      list = list.filter((r) =>
        Object.values(r).some((v) =>
          String(v ?? "")
            .toLowerCase()
            .includes(q)
        )
      );
    }
    if (sortBy) {
      list = [...list].sort((a: any, b: any) => {
        const A = a[sortBy.key] ?? "";
        const B = b[sortBy.key] ?? "";
        if (A < B) return sortBy.dir === "asc" ? -1 : 1;
        if (A > B) return sortBy.dir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [rows, searchQuery, sortBy]);

  const rowsPerPage = 10;
  const pageRows = filtered.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const onHeaderClick = (key: string) => {
    if (sortBy?.key === key) {
      dispatch(setSort({ key, dir: sortBy.dir === "asc" ? "desc" : "asc" }));
    } else {
      dispatch(setSort({ key, dir: "asc" }));
    }
  };

  const startEdit = (id: string) => {
    setEditingId(id);
  };
  const cancelEdit = () => setEditingId(null);

  const saveEditInstant = (row: TRType) => {
    dispatch(updateRow(row));
    setEditingId(null);
  };

  const saveEditBuffered = (id: string, changes: Partial<TRType>) => {
    dispatch(bufferEdit({ id, changes }));
    setEditingId(null);
  };

  const onDelete = (id: string) => {
    if (confirm("Delete this row?")) dispatch(deleteRow(id));
  };

  return (
    <div>
      <Toolbar
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          justifyContent: "space-between",
          p: 0,
          mb: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <TextField
            placeholder="Global search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            size="small"
          />
          <ManageColumnsModal />
          <CSVControls />
        </Box>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <Button
            variant="outlined"
            onClick={() => dispatch(applyAllEdits())}
            disabled={Object.keys(pendingEdits).length === 0}
          >
            Save All
          </Button>
          <Button
            variant="outlined"
            onClick={() => dispatch(discardAllEdits())}
            disabled={Object.keys(pendingEdits).length === 0}
          >
            Cancel All
          </Button>
        </Box>
      </Toolbar>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TR>
              {visibleCols.map((c) => (
                <TableCell
                  key={c.key}
                  onClick={() => onHeaderClick(c.key)}
                  style={{ cursor: "pointer" }}
                  className="mui-table-cell-nowrap"
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <span>{c.label}</span>
                    {sortBy?.key === c.key ? (
                      sortBy.dir === "asc" ? (
                        <ArrowUpwardIcon fontSize="small" />
                      ) : (
                        <ArrowDownwardIcon fontSize="small" />
                      )
                    ) : null}
                  </Box>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TR>
          </TableHead>

          <TableBody>
            {pageRows.map((r) => {
              const buffered = pendingEdits[r.id] ?? {};
              const displayRow = { ...r, ...buffered };
              return (
                <TR key={r.id} hover>
                  {visibleCols.map((c) => (
                    <TableCell
                      key={c.key}
                      onDoubleClick={() => startEdit(r.id)}
                      className="mui-table-cell-nowrap"
                    >
                      {editingId === r.id ? (
                        <InlineEditor
                          row={displayRow}
                          onSave={(newRow) => {
                            // buffer the edit rather than immediately committing so Save All works
                            saveEditBuffered(r.id, newRow);
                          }}
                          onCancel={() => cancelEdit()}
                        />
                      ) : (
                        String(displayRow[c.key] ?? "")
                      )}
                    </TableCell>
                  ))}

                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => startEdit(r.id)}
                      aria-label="edit"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => onDelete(r.id)}
                      aria-label="delete"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TR>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[rowsPerPage]}
      />
    </div>
  );
}
