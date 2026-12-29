import type { Fact } from "@/content/portfolio";

export function Facts({ facts }: { facts: Fact[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
      {facts.map((fact) => (
        <li key={fact.label} className="border-t border-line pt-5">
          <strong className="heading block text-[clamp(2rem,3.5vw,3.4rem)]">{fact.value}</strong>
          <span className="mt-2 block max-w-[24em] text-soft">{fact.label}</span>
        </li>
      ))}
    </ul>
  );
}
