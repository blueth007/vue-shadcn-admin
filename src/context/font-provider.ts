import { getCookie, setCookie, removeCookie } from "@/lib/cookies";
import { ref, type Ref } from "vue";
import { fonts } from "@/config/fonts";

export type Font = (typeof fonts)[number];

export const FONT_COOKIE_NAME = "font";
const FONT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

type FontContextType = {
  font: Ref<Font>;
  setFont: (font: Font) => void;
  resetFont: () => void;
  applyFont: (font: string) => void;
};
/** 全局共享变量 font  */
const font = ref<Font>("system");

export const useFont = (): FontContextType => {
  const savedFont = getCookie(FONT_COOKIE_NAME);
  font.value = fonts.includes(savedFont as Font) ? (savedFont as Font) : fonts[0];

  const applyFont = (font: string) => {
    const root = document.documentElement;
    root.classList.forEach((cls) => {
      if (cls.startsWith("font-")) root.classList.remove(cls);
    });
    root.classList.add(`font-${font}`);
  };

  const setFont = (newFont: Font) => {
    setCookie(FONT_COOKIE_NAME, newFont, FONT_COOKIE_MAX_AGE);
    font.value = newFont;
  };

  const resetFont = () => {
    removeCookie(FONT_COOKIE_NAME);
    font.value = fonts[0];
  };
  return { font, setFont, resetFont, applyFont };
};
