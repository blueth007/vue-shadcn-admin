import { ref } from "vue";

/**
 * Custom hook for confirm dialog
 * @param initialState string | null
 * @returns A stateful value, and a function to update it.
 * @example const [open, setOpen] = useDialogState<string>()
 */

export default function useDialogState<T extends string | boolean>(initialState: T | null = null) {
  const open = ref<T | null>(initialState);
  const setOpen = (str: T | null): void => {
    open.value = open.value === str ? null : str;
  };

  return { open, setOpen } as const;
}
