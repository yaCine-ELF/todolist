import { Button } from "@/components/ui/button"
import { ArrowUpDown } from "lucide-react"

export const columns  =({ onEdit, onDelete }) =>[
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status"
  },
  {
    accessorKey: "priority",
    header: "Priority"
  },
  {
    header: "Actions",
    id: "actions",
    cell: ({ row }) => {
      const task = row.original
      return (
        <div className="flex flex-wrap items-center gap-2 md:flex-row">
          <Button variant="outline" onClick={() => {console.log(task.id)
            onEdit(task)
          }}>edit</Button>
          <Button variant="destructive" onClick={() => {
            onDelete(task.id)
          }

          }>delete</Button>
        </div>
      )
    }
  }
]
