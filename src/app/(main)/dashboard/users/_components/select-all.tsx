import { Subscribe, type Table } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { UserRow } from "./data";

export function SelectAll({ table, id }: { table: Table<DataTableFeatures, UserRow>; id?: string }) {
  return (
    <Subscribe source={table.atoms.rowSelection}>
      {() => (
        <Checkbox
          slot={null}
          id={id}
          aria-label="Select all users on this page"
          isDisabled={!table.getRowModel().rows.length}
          isSelected={table.getIsAllPageRowsSelected()}
          isIndeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
          onChange={table.toggleAllPageRowsSelected}
        />
      )}
    </Subscribe>
  );
}
