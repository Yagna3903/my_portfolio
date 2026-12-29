import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

const subscribe = (notify: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

/** True for people who have asked their device for less motion. */
export const useCalm = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
