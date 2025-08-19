// src/componets/DataTable/DataTable.tsx
// A typed, accessible, Tailwind-styled DataTable with sorting, multi-row selection,
// loading & empty states. Stays within the props from the assignment.

import React from "react";

// ---- Types from the assignment ----
export interface Column<T> {
  key: string;                 // unique column key
  title: string;               // header text
  dataIndex: keyof T;          // property from T to display
  sortable?: boolean;          // enables click-to-sort
}

export interface DataTableProps<T extends Record<string, any>> {
  data: T[];                   // table data
  columns: Column<T>[];        // columns config
  loading?: boolean;           // loading state
  selectable?: boolean;        // enables checkbox selection (multiple)
  onRowSelect?: (selectedRows: T[]) => void; // selected rows callback
}

// ---- Internal helper types ----
type SortOrder = "asc" | "desc";
interface SortState<T> {
  column?: Column<T>;
  order?: SortOrder;
}

// ---- Utility: compare values for sorting safely ----
function compareValues(a: unknown, b: unknown): number {
  // Normalize values for robust comparison (numbers, strings, dates)
  const toVal = (v: unknown) =>
    v instanceof Date ? v.getTime() : typeof v === "string" ? v.toLowerCase() : v;

  const va = toVal(a) as any;
  const vb = toVal(b) as any;

  if (va == null && vb == null) return 0;
  if (va == null) return -1;
  if (vb == null) return 1;

  if (typeof va === "number" && typeof vb === "number") return va - vb;
  if (va > vb) return 1;
  if (va < vb) return -1;
  return 0;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  // NOTE: For demo we use row index as key/identifier.
  // In real apps prefer a stable unique id, e.g., dataIndex: "id".
  const [sortState, setSortState] = React.useState<SortState<T>>({});
  const [selected, setSelected] = React.useState<Set<number>>(new Set());

  // ---- Derived: sorted data ----
  const sortedData = React.useMemo(() => {
    if (!sortState.column || !sortState.order) return data;
    const { column, order } = sortState;
    const key = column.dataIndex;

    const copy = [...data];
    copy.sort((ra, rb) => {
      const cmp = compareValues(ra[key], rb[key]);
      return order === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [data, sortState]);

  // ---- Toggles sorting (none -> asc -> desc -> none) ----
  const toggleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    setSortState((prev) => {
      if (prev.column?.key !== col.key) {
        return { column: col, order: "asc" };
      }
      if (prev.order === "asc") return { column: col, order: "desc" };
      if (prev.order === "desc") return {};
      return { column: col, order: "asc" };
    });
  };

  // ---- Selection handlers ----
  const isAllSelected = selectable && sortedData.length > 0 && selected.size === sortedData.length;

  const toggleAll = () => {
    if (!selectable) return;
    setSelected((prev) => {
      const next = new Set<number>();
      if (!isAllSelected) {
        sortedData.forEach((_, idx) => next.add(idx));
      }
      // notify
      onRowSelect?.(Array.from(next).map((i) => sortedData[i]));
      return next;
    });
  };

  const toggleOne = (rowIdx: number) => {
    if (!selectable) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(rowIdx)) next.delete(rowIdx);
      else next.add(rowIdx);
      // notify
      onRowSelect?.(Array.from(next).map((i) => sortedData[i]));
      return next;
    });
  };

  // ---- Accessibility helpers ----
  const ariaSortFor = (col: Column<T>): React.AriaAttributes["aria-sort"] => {
    if (sortState.column?.key !== col.key) return "none";
    return sortState.order === "asc" ? "ascending" : "descending";
  };

  // ---- Render ----
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white">
      {/* Loading overlay */}
      {loading && (
        <div
          className="absolute z-10 flex h-32 w-full items-center justify-center gap-2 bg-white/60"
          aria-live="polite"
          aria-busy="true"
        >
          <svg
            className="h-5 w-5 animate-spin"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" />
          </svg>
          <span className="text-sm text-gray-600">Loading...</span>
        </div>
      )}

      <table className="min-w-full table-fixed text-left" role="table" aria-colcount={columns.length + (selectable ? 1 : 0)}>
        <thead className="bg-gray-50">
          <tr role="row">
            {selectable && (
              <th className="w-12 p-3">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={!!isAllSelected}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="select-none p-3 text-sm font-semibold text-gray-700"
                aria-sort={ariaSortFor(col)}
              >
                {col.sortable ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 hover:underline"
                    onClick={() => toggleSort(col)}
                    aria-label={`Sort by ${col.title}`}
                  >
                    {col.title}
                    <span aria-hidden>
                      {sortState.column?.key === col.key
                        ? sortState.order === "asc"
                          ? "▲"
                          : "▼"
                        : "↕"}
                    </span>
                  </button>
                ) : (
                  col.title
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {/* Empty state */}
          {!loading && sortedData.length === 0 && (
            <tr>
              <td
                className="p-6 text-center text-sm text-gray-500"
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                No data to display
              </td>
            </tr>
          )}

          {/* Rows */}
          {!loading &&
            sortedData.map((row, idx) => (
              <tr
                key={idx}
                className="border-t border-gray-100 hover:bg-gray-50"
                role="row"
              >
                {selectable && (
                  <td className="w-12 p-3">
                    <input
                      type="checkbox"
                      aria-label={`Select row ${idx + 1}`}
                      checked={selected.has(idx)}
                      onChange={() => toggleOne(idx)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="truncate p-3 text-sm text-gray-800">
                    {/* simple renderer: show string value */}
                    {String(row[col.dataIndex] ?? "")}
                  </td>
                ))}
              </tr>
            ))}

          {/* Skeletons while loading */}
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <tr key={`skeleton-${i}`} className="border-t border-gray-100">
                {selectable && <td className="w-12 p-3" />}
                {columns.map((col) => (
                  <td key={col.key} className="p-3">
                    <div className="h-3 w-2/3 animate-pulse rounded bg-gray-200" />
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
