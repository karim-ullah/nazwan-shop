import { Button } from '@/components/ui/button'
import {columnDef} from '@tanstack/react-table'

export const columns: columnDef<>[] = [
    {
        accessorKey: 'title',
        header: 'Title'
    },
    {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: 'price',
    header: ({column}) => (
        <Button variant={'ghost'} onClick={()=> column.toggleSorting(column.getIsSorted() === 'asc')}>
            Price
        </Button>
    ),
    cell: ({row}) => (
        const price = Number(row.getValue('price'))
        return `৳${price.toLocaleString("en-BD")}`
    )
  },

  {
    accessorKey: "stock",
    header: "Stock",
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;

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