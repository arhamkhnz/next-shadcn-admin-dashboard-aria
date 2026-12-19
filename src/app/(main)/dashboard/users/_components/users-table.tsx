import type { ReactTable } from "@tanstack/react-table";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

export function UsersTable({ table }: { table: ReactTable<DataTableFeatures, UserRow> }) {
  return (
    <div>
      <Table className="**:data-[slot='table-cell']:px-4 **:data-[slot='table-head']:px-4">
        <TableHeader className="[&_tr]:border-t">
          {table.getHeaderGroups().flatMap((headerGroup) =>
            headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                isRowHeader={
                  header ===
                  headerGroup.headers.find((candidate) => !["select", "actions"].includes(candidate.column.id))
                }
                className="py-4 font-normal"
              >
                {header.isPlaceholder ? null : <table.FlexRender header={header} />}
              </TableHead>
            )),
          )}
        </TableHeader>

        <TableBody renderEmptyState={() => <div className="flex h-24 items-center justify-center">No results.</div>}>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              id={row.id}
              key={row.id}
              className="border-border/60 hover:bg-white/2.5"
              data-state={table.state.rowSelection[row.id] && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className="py-4">
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
