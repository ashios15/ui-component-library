import React from "react";
import { cn } from "../../utils/cn";

// ─── Table Types ───
export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  className?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  caption?: string;
  emptyMessage?: string;
  className?: string;
  onRowClick?: (row: T) => void;
  striped?: boolean;
}

/**
 * Accessible data table with sorting support.
 * Uses semantic HTML (<table>, <caption>, <th scope>) for screen readers.
 */
export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  caption,
  emptyMessage = "No data available.",
  className,
  onRowClick,
  striped = true,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        "overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700",
        className,
      )}
    >
      <table className="w-full text-sm text-left">
        {caption && (
          <caption className="px-4 py-2 text-left text-sm font-medium text-gray-600 dark:text-gray-400">
            {caption}
          </caption>
        )}
        <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-gray-800 dark:text-gray-400">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn("px-4 py-3 font-semibold", col.className)}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-gray-500 dark:text-gray-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={keyExtractor(row)}
                className={cn(
                  "border-t border-gray-200 dark:border-gray-700",
                  striped && idx % 2 === 1 && "bg-gray-50 dark:bg-gray-800/50",
                  onRowClick &&
                    "cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/10",
                )}
                onClick={() => onRowClick?.(row)}
                tabIndex={onRowClick ? 0 : undefined}
                role={onRowClick ? "button" : undefined}
                onKeyDown={(e) => {
                  if (onRowClick && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onRowClick(row);
                  }
                }}
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-4 py-3", col.className)}>
                    {col.render
                      ? col.render(row)
                      : ((row as Record<string, unknown>)[
                          col.key
                        ] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
