"use client";
import React, { useRef } from "react";
import { Button } from "@mui/material";
import Papa from "papaparse";
import { useDispatch, useSelector } from "react-redux";
import { setRows } from "../store/tableSlice";
import { RootState } from "../store";
import FileSaver from "file-saver";

export default function CSVControls() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const state = useSelector((s: RootState) => s.table);

  const onImportClick = () => inputRef.current?.click();

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        if (results.errors && results.errors.length) {
          alert(
            "CSV parse errors: " +
              results.errors.map((er) => er.message).join("; ")
          );
          return;
        }
        const data = (results.data as any[]).map((row) => row);
        const mapped = data.map((r) => ({
          id: r.id ?? crypto.randomUUID(),
          ...r,
        }));
        dispatch(setRows(mapped));
      },
      error(err) {
        alert("CSV parse error: " + err.message);
      },
    });
    // reset input to allow reimport if same file chosen
    e.currentTarget.value = "";
  };

  const onExport = () => {
    const visible = state.visibleColumns;
    const rows = state.rows.map((r) => {
      const obj: any = {};
      visible.forEach((k) => (obj[k] = r[k] ?? ""));
      return obj;
    });
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    FileSaver.saveAs(blob, "export.csv");
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        style={{ display: "none" }}
        onChange={onFile}
      />
      <Button variant="contained" onClick={onImportClick}>
        Import CSV
      </Button>
      <Button variant="outlined" onClick={onExport}>
        Export CSV
      </Button>
    </div>
  );
}
