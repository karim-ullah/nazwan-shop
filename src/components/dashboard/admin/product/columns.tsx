import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  type ColumnDef,
  columnFilteringFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_basic,
  tableFeatures,
} from "@tanstack/react-table";
import type { productType } from "@/types";

export const features = tableFeatures({
  columnFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { basic: sortFn_basic },
});

export type ProductRow = Pick<productType, "title" | "sku" | "price" | "stock" | "status">;

export const columns: ColumnDef<typeof features, ProductRow>[] = [
  {
    accessorKey: "title",
    header: "Title",
    filterFn: "includesString",
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: 'price',
    sortFn: "basic",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Price
      </Button>
    ),
    cell: ({ row }) => `৳${row.original.price.toLocaleString("en-BD")}`,
  },

  {
    accessorKey: "stock",
    header: "Stock",
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const { status } = row.original;

      return (
        <Badge
          variant={
            status === "active"
              ? "default"
              : status === "draft"
                ? "secondary"
                : "outline"
          }
        >
          {status}
        </Badge>
      );
    },
  },
]
