"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { Button, TextField, Box } from "@mui/material";
import { TableRow } from "../types";

interface Props {
  row: TableRow;
  onSave: (row: TableRow) => void;
  onCancel: () => void;
}

export default function InlineEditor({ row, onSave, onCancel }: Props) {
  const { register, handleSubmit } = useForm({ defaultValues: row });

  const submit = (data: any) => {
    if (data.age && isNaN(Number(data.age))) {
      alert("Age must be a number");
      return;
    }
    onSave({ ...row, ...data });
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <Box
        sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}
      >
        <TextField {...register("name")} label="Name" size="small" />
        <TextField {...register("email")} label="Email" size="small" />
        <TextField {...register("age")} label="Age" size="small" />
        <TextField {...register("role")} label="Role" size="small" />
        <Button type="submit" variant="contained" size="small">
          Save
        </Button>
        <Button onClick={onCancel} size="small">
          Cancel
        </Button>
      </Box>
    </form>
  );
}
