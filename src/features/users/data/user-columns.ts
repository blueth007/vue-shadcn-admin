import { h, ref } from "vue";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/vue-table";
import { type User } from "./schema";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import ActionControl from "../components/UsersActionControl.vue";
import { callTypes, roles } from "./data";

export const columns: ColumnDef<User>[] = [
  {
    id: "select",
    header: ({ table }) =>
      h(Checkbox, {
        modelValue: table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate"),
        "onUpdate:modelValue": (value) => table.toggleAllPageRowsSelected(!!value),
        ariaLabel: "Select all",

        class: cn("translate-y-[2px] "),
      }),
    cell: ({ row }) =>
      h(Checkbox, {
        modelValue: row.getIsSelected(),
        "onUpdate:modelValue": (value) => row.toggleSelected(!!value),
        ariaLabel: "Select row",
      }),
    enableSorting: false,
    enableHiding: false,
  },
  // 列的配置
  {
    accessorKey: "username",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Username" }),
    cell: ({ row }) => h("span", { class: "max-w-36 ps-3" }, row.getValue("username")),
    meta: {
      className: cn(
        "drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]",
        "ps-0.5 max-md:sticky start-6 @4xl/content:table-cell @4xl/content:drop-shadow-none",
      ),
    },
    enableHiding: false,
  },
  {
    id: "fullName",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Name" }),
    cell: ({ row }) => {
      const { firstName, lastName } = row.original;
      const fullName = `${firstName} ${lastName}`;
      return h("span", { class: "max-w-36 " }, fullName);
    },
    meta: { class: "w-36" },
  },
  {
    accessorKey: "email",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Email" }),
    cell: ({ row }) => h("div", { class: "w-fit ps-2 text-nowrap" }, row.getValue("email")),
  },
  {
    accessorKey: "phoneNumber",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Phone Number" }),
    cell: ({ row }) => h("div", row.getValue("phoneNumber")),
    enableSorting: false,
  },
  {
    accessorKey: "status",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Status" }),
    cell: ({ row }) => {
      const { status } = row.original;
      const badgeColor = callTypes.get(status);
      return h("div", { class: "flex space-x-2" }, [
        h(
          Badge,
          { variant: "outline", class: cn("capitalize", badgeColor) },

          {
            default: () => row.getValue("status"),
          },
        ),
      ]);
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: "role",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Role" }),
    cell: ({ row }) => {
      const { role } = row.original;
      const userType = roles.find(({ value }) => value === role);

      if (!userType) {
        return null;
      }

      return h("div", { class: "flex items-center gap-x-2" }, [
        userType.icon && h(userType.icon, { size: 16, class: "text-muted-foreground" }),
        h("span", { class: "text-sm capitalize" }, row.getValue("role")),
      ]);
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
    enableHiding: false,
  },
  //
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const user = row.original;

      return h(ActionControl, {
        user,
      });
    },
  },
];
