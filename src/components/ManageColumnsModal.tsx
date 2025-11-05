"use client";
import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControlLabel,
  Checkbox,
  List,
  ListItem,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setColumns, setVisibleColumns } from "../store/tableSlice";

export default function ManageColumnsModal() {
  const [open, setOpen] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const dispatch = useDispatch();
  const { columns, visibleColumns } = useSelector((s: RootState) => s.table);

  const toggle = () => setOpen((v) => !v);

  const onAdd = () => {
    const label = newLabel.trim();
    if (!label) return;
    const key = label.toLowerCase().replace(/\s+/g, "_");
    if (columns.some((c) => c.key === key)) {
      alert("Column already exists");
      return;
    }
    const next = [...columns, { key, label }];
    dispatch(setColumns(next));
    dispatch(setVisibleColumns([...visibleColumns, key]));
    setNewLabel("");
  };

  const onToggleVisible = (key: string) => {
    const next = visibleColumns.includes(key)
      ? visibleColumns.filter((k) => k !== key)
      : [...visibleColumns, key];
    dispatch(setVisibleColumns(next));
  };

  return (
    <>
      <Button variant="outlined" onClick={toggle}>
        Manage Columns
      </Button>
      <Dialog open={open} onClose={toggle} fullWidth>
        <DialogTitle>Manage Columns</DialogTitle>
        <DialogContent>
          <List>
            {columns.map((c) => (
              <ListItem key={c.key} divider>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={visibleColumns.includes(c.key)}
                      onChange={() => onToggleVisible(c.key)}
                    />
                  }
                  label={c.label}
                />
              </ListItem>
            ))}
          </List>

          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <TextField
              label="New column label"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              fullWidth
            />
            <Button onClick={onAdd} variant="contained">
              Add
            </Button>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={toggle}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
