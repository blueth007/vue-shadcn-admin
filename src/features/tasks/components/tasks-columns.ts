import { type ColumnDef } from "@tanstack/vue-table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/data-table";
import { labels, priorities, statuses } from "../data/data";
import { type Task } from "../data/schema";
import DataTableRowActions from "./data-table-row-actions.vue";
import { h } from "vue";
import { cn } from "@/lib/utils";

export const tasksColumns: ColumnDef<Task>[] = [
   
   {
    id: "select",
    header: ({ table }) => h(Checkbox, {
      "modelValue": table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate"),
      "onUpdate:modelValue": value => table.toggleAllPageRowsSelected(!!value),
      "aria-label": "Select all",
      class: cn("translate-y-[2px]")
    }),
    cell: ({ row }) => h(Checkbox, {
      "modelValue": row.getIsSelected(),
      "onUpdate:modelValue": value => row.toggleSelected(!!value),
      "aria-label": "Select row",
      class: cn("translate-y-[2px]")
    }),
    enableSorting: false,
    enableHiding: false,
  
  },
  {
    accessorKey: "id",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Task" }),
    cell: ({ row }) => h("span", { class: "font-mono text-muted-foreground" }, row.original.id),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Title" }),
    meta: {
      class: "ps-1 max-w-0 w-2/3",
      tdClass: "ps-4",
    },
    cell: ({ row }) => {
      const label = labels.find((label) => label.value === row.original.label);
      return h("div", { class: "flex space-x-2" }, [
        label &&
          h(
            Badge,
            { variant: "secondary" },
            {
              default: () => label.label,
            },
          ),
        h("span", { class: "truncate font-medium" }, row.original.title),
      ]);
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return h(DataTableColumnHeader, { column, title: "Status" });
    },
    enableGrouping: true,
    meta: { class: "ps-1", tdClass: "ps-4" },
    cell: ({ row }) => {
      const status = statuses.find((status) => status.value === row.original.status);
      if (!status) {
        return null;
      }
      const iconComponent = status.icon;

      return h("div", { class: "flex items-center gap-2" }, [
        iconComponent && h(iconComponent, { class: "size-4 text-muted-foreground " }),
        h("span", status.label),
      ]);
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "priority",
    header: ({ column }) => {
      return h(DataTableColumnHeader, { column, title: "Priority" });
    },
    meta: { class: "ps-1", tdClass: "ps-3" },
    cell: ({ row }) => {
      const priority = priorities.find((priority) => priority.value === row.getValue("priority"));

      if (!priority) {
        return null;
      }
      const iconComponent = priority.icon;

      return h("div", { class: "flex items-center gap-2" }, [
        iconComponent && h(iconComponent, { class: "size-4 text-muted-foreground " }),
        h("span", priority.label),
      ]);
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    id: "actions",
    cell: ({ row }) => h(DataTableRowActions, { row }),
  },
];
