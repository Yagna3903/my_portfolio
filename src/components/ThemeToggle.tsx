"use client";

import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" aria-label="Switch between light and dark" className="grid size-11 place-items-center" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <FiMoon aria-hidden className="size-[1.15rem] dark:hidden" />
      <FiSun aria-hidden className="hidden size-[1.15rem] dark:block" />
    </button>
  );
}
