"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Pauses the animations inside while they are off screen, to save battery. */
export function WhileVisible(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const watch = new IntersectionObserver((entries) => {
      element.toggleAttribute("data-paused", !entries[entries.length - 1].isIntersecting);
    });
    watch.observe(element);
    return () => watch.disconnect();
  }, []);
  return <div ref={ref} {...props} />;
}
