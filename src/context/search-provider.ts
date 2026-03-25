import { ref, type Ref } from "vue";

interface SearchContextType {
  open: Ref<boolean | undefined>;
  setOpen: (value: boolean) => void;
}
//共享search-provider状态
const open = ref(false);

export function useSearch(): SearchContextType {
  const setOpen = (value: boolean) => {
    console.log("Set provideSearch:", value);
    open.value = value;
  };

  return { open, setOpen };
}
