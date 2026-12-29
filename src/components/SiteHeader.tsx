"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { profile, type CaseStudy } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const sections = ["About", "Experience", "Projects", "Skills", "Certifications", "Contact"];

/** Sits on the page's first section, then returns as a bar when the reader scrolls up. */
export function SiteHeader({ tone }: { tone: CaseStudy["tone"] }) {
  const [place, setPlace] = useState<"top" | "bar" | "away">("top");
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Next's Link ignores a click when its address is already the current one, so links within the home page are plain ones.
  const home = usePathname() === "/";
  const To = home ? "a" : Link;
  const links = sections.map((name) => ({ name, href: `${home ? "" : "/"}#${name.toLowerCase()}` }));

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (now < 90) setPlace("top");
      else if (Math.abs(now - last) > 6) setPlace(now < last ? "bar" : "away");
      last = now;
    };
    // The page can open part-way down, after a refresh or from a link to a section.
    const frame = requestAnimationFrame(() => {
      if (window.scrollY >= 90) setPlace("away");
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Links within a page glide to their section. Opening another page, or going back, stays instant.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest('a[href^="#"]')) return;
      document.documentElement.dataset.glide = "";
      setTimeout(() => delete document.documentElement.dataset.glide, 1000);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // The open menu closes on Escape, a tap outside it, or a turn to a screen wide enough for the full bar.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    const onPress = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) close();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const solid = open || place !== "top";
  return (
    <header
      ref={bar}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 has-focus-visible:translate-y-0 print:hidden",
        solid ? "tone-paper border-b border-line" : `tone-${tone} !bg-transparent`,
        place === "away" && !open && "-translate-y-full",
      )}
    >
      <div className="wrap flex min-h-[72px] items-center gap-7">
        <To href={home ? "#top" : "/"} className="mr-auto py-2 leading-tight font-semibold no-underline" onClick={() => setOpen(false)}>
          {profile.firstName} {profile.lastName}
        </To>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {links.map(({ name, href }) => (
            <To key={name} href={href} className="py-2 text-[0.97rem] no-underline hover:underline">{name}</To>
          ))}
        </nav>
        <div className="-mr-3 flex items-center">
          <ThemeToggle />
          <button ref={menuButton} type="button" className="grid size-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? <FiX aria-hidden className="size-6" /> : <FiMenu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Main" hidden={!open} className="wrap grid max-h-[calc(100dvh-72px)] gap-x-10 overflow-y-auto pb-6 lg:hidden [@media(max-height:480px)]:grid-cols-2">
        {links.map(({ name, href }) => (
          <To key={name} href={href} className="heading block border-t border-line py-4 text-2xl no-underline" onClick={() => setOpen(false)}>{name}</To>
        ))}
      </nav>
    </header>
  );
}
