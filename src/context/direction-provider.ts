import { getCookie, setCookie, removeCookie } from "@/lib/cookies";
import { ref, type Ref } from "vue";
export type Direction = "ltr" | "rtl";

const DEFAULT_DIRECTION = "ltr";
const DIRECTION_COOKIE_NAME = "dir";
const DIRECTION_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

type DirectionContextType = {
  defaultDir: Direction;
  dir: Ref<Direction>;
  setDir: (dir: Direction) => void;
  resetDir: () => void;
};

const dir = ref<Direction>(DEFAULT_DIRECTION);
const _setDir = (direction: Direction) => {
  dir.value = direction;
};

const useDirection = (): DirectionContextType => {
  dir.value =
    (getCookie(DIRECTION_COOKIE_NAME) as Direction) || DEFAULT_DIRECTION;
  const setDir = (direction: Direction) => {
    _setDir(direction);
    setCookie(DIRECTION_COOKIE_NAME, direction, DIRECTION_COOKIE_MAX_AGE);
  };

  const resetDir = () => {
    _setDir(DEFAULT_DIRECTION);
    removeCookie(DIRECTION_COOKIE_NAME);
  };
  return {
    defaultDir: DEFAULT_DIRECTION,
    dir,
    setDir,
    resetDir,
  };
};

export { useDirection, DIRECTION_COOKIE_NAME };
export type { DirectionContextType };
