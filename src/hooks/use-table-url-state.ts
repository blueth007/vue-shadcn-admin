import { ref, watch, computed, type Ref } from "vue";
import {
  useRoute,
  useRouter,
  type RouteLocationAsRelativeGeneric,
  type RouteLocationAsPathGeneric,
  type NavigationFailure,
  type LocationQueryRaw,
} from "vue-router";
import type { ColumnFiltersState, OnChangeFn, PaginationState } from "@tanstack/vue-table";
type SearchRecord = Record<string, unknown>;

type UseTableUrlStateParams = {
  search: SearchRecord;
  navigate: (to: string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric) => Promise<void | NavigationFailure | undefined>;
  pagination?: {
    pageKey?: string;
    pageSizeKey?: string;
    defaultPage?: number;
    defaultPageSize?: number;
  };
  globalFilter?: {
    enabled?: boolean;
    key?: string;
    trim?: boolean;
  };
  columnFilters?: Array<
    | {
        columnId: string;
        searchKey: string;
        type?: "string";
        // Optional transformers for custom types
        serialize?: (value: unknown) => unknown;
        deserialize?: (value: unknown) => unknown;
      }
    | {
        columnId: string;
        searchKey: string;
        type: "array";
        serialize?: (value: unknown) => unknown;
        deserialize?: (value: unknown) => unknown;
      }
  >;
};

type UseTableUrlStateReturn = {
  // Global filter
  globalFilter?: Ref<string | undefined>;
  onGlobalFilterChange?: OnChangeFn<string>;
  // Column filters
  columnFilters: Ref<ColumnFiltersState>;
  onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
  // Pagination
  pagination: Ref<PaginationState>;
  onPaginationChange: OnChangeFn<PaginationState>;
  // Helpers
  ensurePageInRange: (pageCount: number, opts?: { resetTo?: "first" | "last" }) => void;
  setQuerySearch?: (value: SearchRecord) => void;
};

export function useTableUrlState(params: UseTableUrlStateParams): UseTableUrlStateReturn {
  const { search, navigate, pagination: paginationCfg, globalFilter: globalFilterCfg, columnFilters: columnFiltersCfg = [] } = params;

  const pageKey = paginationCfg?.pageKey ?? "page";
  const pageSizeKey = paginationCfg?.pageSizeKey ?? "pageSize";
  const defaultPage = paginationCfg?.defaultPage ?? 1;
  const defaultPageSize = paginationCfg?.defaultPageSize ?? 10;

  const globalFilterKey = globalFilterCfg?.key ?? "filter";
  const globalFilterEnabled = globalFilterCfg?.enabled ?? true;
  const trimGlobal = globalFilterCfg?.trim ?? true;
  const querySearch = ref(search);

  const initialColumnFilters = computed(() => {
    const collected: ColumnFiltersState = [];
    for (const cfg of columnFiltersCfg) {
      const raw = (querySearch.value as SearchRecord)[cfg.searchKey];
      const deserialize = cfg.deserialize ?? ((v: unknown) => v);
      if (cfg.type === "string") {
        const value = (deserialize(raw) as string) ?? "";
        if (typeof value === "string" && value.trim() !== "") {
          collected.push({ id: cfg.columnId, value });
        }
      } else {
        // default to array type
        const value = (deserialize(raw) as unknown[]) ?? [];
        if (Array.isArray(value) && value.length > 0) {
          collected.push({ id: cfg.columnId, value });
        }
      }
    }
    return collected;
  });

  const setQuerySearch = (value: SearchRecord) => (querySearch.value = value);
  const columnFilters = ref<ColumnFiltersState>(initialColumnFilters.value);
  const setColumnFilters: OnChangeFn<ColumnFiltersState> = (updaterOrValue) => {
    columnFilters.value = typeof updaterOrValue === "function" ? updaterOrValue(columnFilters.value) : updaterOrValue;
    console.log("setColumnFilters", columnFilters.value);
  };

  const pagination = ref<PaginationState>({
    pageIndex: Math.max(0, (((search as SearchRecord)[pageKey] as number) ?? defaultPage) - 1),
    pageSize: ((search as SearchRecord)[pageSizeKey] as number) ?? defaultPageSize,
  });

  const globalFilter: Ref<string | undefined> = ref(
    globalFilterEnabled ? ((search as SearchRecord)[globalFilterKey] as string | undefined) : undefined,
  );

  const onGlobalFilterChange: OnChangeFn<string> | undefined = (updater) => {
    if (!globalFilterEnabled) return undefined;
    const next = typeof updater === "function" ? updater(globalFilter.value ?? "") : updater;
    const value = trimGlobal ? next.trim() : next;

    globalFilter.value = value;
    const _query = { ...querySearch.value, [globalFilterKey]: globalFilter.value ?? undefined } as LocationQueryRaw;
    if (!value) delete _query[globalFilterKey];
    console.log("onGlobalFilterChange:", value, "search :", querySearch.value, "query:", _query);
    // navigate({ query: columnFilters.value.length > 0 || value ? _query : {} });
  };
  const onPaginationChange: OnChangeFn<PaginationState> = (updaterOrValue) => {
    pagination.value = typeof updaterOrValue === "function" ? updaterOrValue(pagination.value) : updaterOrValue;

    const nextPage = pagination.value.pageIndex + 1;
    const nextPageSize = pagination.value.pageSize;

    const _query = {
      [globalFilterKey]: globalFilter.value ?? undefined,
      ...columnFilters.value.reduce((acc, f) => ({ ...acc, [f.id]: f.value }), {}),
      [pageKey]: nextPage <= defaultPage ? undefined : nextPage,
      [pageSizeKey]: nextPageSize === defaultPageSize ? undefined : nextPageSize,
    } as LocationQueryRaw;
    console.log("onPaginationChange", querySearch.value, columnFilters.value, _query);

    if (!globalFilter.value) delete _query[globalFilterKey];
    navigate({ query: _query });
  };

  const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = (updater) => {
    console.log("onColumnFiltersChange", search);
    const next = typeof updater === "function" ? updater(columnFilters.value) : updater;
    setColumnFilters(next);
    const patch: Record<string, unknown> = {};

    for (const cfg of columnFiltersCfg) {
      const found = next.find((f) => f.id === cfg.columnId);
      const serialize = cfg.serialize ?? ((v: unknown) => v);
      if (cfg.type === "string") {
        const value = typeof found?.value === "string" ? (found.value as string) : "";
        patch[cfg.searchKey] = value.trim() !== "" ? serialize(value) : undefined;
      } else {
        const value = Array.isArray(found?.value) ? (found!.value as unknown[]) : [];
        patch[cfg.searchKey] = value.length > 0 ? serialize(value) : undefined;
      }
    }

    const _query = { ...querySearch.value, ...patch } as LocationQueryRaw;
    console.log("onColumnFiltersChange:", _query, "search:", { ...querySearch.value });
    navigate({ query: columnFilters.value.length > 0 ? _query : {} });
  };
  const ensurePageInRange = (pageCount: number, opts: { resetTo?: "first" | "last" } = { resetTo: "first" }) => {
    const currentPage = (querySearch.value as SearchRecord)[pageKey];
    const pageNum = typeof currentPage === "number" ? currentPage : defaultPage;
    if (pageCount > 0 && pageNum > pageCount) {
      // navigate({
      //   replace: true,
      //   search: (prev) => ({
      //     ...(prev as SearchRecord),
      //     [pageKey]: opts.resetTo === "last" ? pageCount : undefined,
      //   }),
      // });
    }
  };
  return {
    globalFilter: globalFilterEnabled ? (globalFilter ?? "") : undefined,
    onGlobalFilterChange,
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange,
    ensurePageInRange,
    setQuerySearch,
  };
}
