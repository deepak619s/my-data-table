export interface TableRow {
  id: string;
  name?: string;
  email?: string;
  age?: number | string;
  role?: string;
  [key: string]: any;
}

export interface Column {
  key: string;
  label: string;
}
