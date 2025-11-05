import Papa from "papaparse";
import { TableRow } from "../types";

export function parseCsv(
  file: File
): Promise<{ data: TableRow[]; errors: string[] }> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const errs: string[] = [];
        const rows: TableRow[] = (results.data as any[]).map((r) => {
          const normalized: any = {};
          Object.keys(r).forEach(
            (key) => (normalized[key.trim().toLowerCase()] = r[key])
          );
          return normalized as TableRow;
        });
        resolve({ data: rows, errors: errs });
      },
      error(err) {
        resolve({ data: [], errors: [err.message] });
      },
    });
  });
}
