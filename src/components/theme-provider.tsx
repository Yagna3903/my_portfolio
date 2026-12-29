"use client";

import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { useEffect, type ComponentProps } from "react";
import { barColor } from "@/lib/site";

/** Keeps the browser's own bar on phones in step with the light and dark button. */
function BrowserBar() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;
    // Browsers use the first tag that matches, and Next rewrites its own on every page, so this one goes in front.
    const tag = document.createElement("meta");
    tag.name = "theme-color";
    tag.content = barColor[resolvedTheme];
    document.head.prepend(tag);
    return () => tag.remove();
  }, [resolvedTheme]);
  return null;
}

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemes>) {
  return (
    <NextThemes {...props}>
      <BrowserBar />
      {children}
    </NextThemes>
  );
}
