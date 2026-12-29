"use client";

import { useId, useState } from "react";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";

const fields = [
  { name: "Program", options: ["Before and after school", "Before school only", "After school only"] },
  { name: "Start date", options: ["January 12", "February 2", "March 2"] },
  { name: "Payment plan", options: ["Monthly", "Every two weeks"] },
  { name: "Allowed to pick up", options: ["Two parents", "Two parents and a grandparent"] },
];

interface Entry {
  id: number;
  who: string;
  field: string;
  from: string;
  to: string;
  when: string;
}

const earlier: Entry[] = [
  { id: 2, who: "Office administrator", field: "Start date", from: "January 5", to: "January 12", when: "Tuesday, 4:12 PM" },
  { id: 1, who: "Centre manager", field: "Program", from: "After school only", to: "Before and after school", when: "Monday, 9:40 AM" },
];

/** A small working model of field-level change history, with made-up data. */
export function ChangeHistory() {
  const id = useId();
  const [values, setValues] = useState(fields.map((field) => field.options[0]));
  const [entries, setEntries] = useState(earlier);

  const change = (index: number, to: string) => {
    const from = values[index];
    setValues(values.map((value, i) => (i === index ? to : value)));
    const when = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setEntries([{ id: entries[0].id + 1, who: "You", field: fields[index].name, from, to, when: `Today, ${when}` }, ...entries]);
  };

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
      <div className="bg-(--node) p-[clamp(20px,3vw,44px)]">
        <h4 className="heading text-[clamp(1.4rem,2vw,1.9rem)]">Try it: change a field</h4>
        <p className="mt-2 text-soft">A working model of the idea, with made-up data.</p>
        <div className="mt-7 grid gap-5">
          {fields.map((field, i) => (
            <div key={field.name}>
              <label htmlFor={`${id}-${i}`} className="mb-1.5 block text-[0.95rem] font-medium">{field.name}</label>
              <span className="relative block">
                <select id={`${id}-${i}`} value={values[i]} onChange={(event) => change(i, event.target.value)} className="h-12 w-full appearance-none rounded-md border border-(--wire) bg-bg pr-11 pl-3.5 text-base text-fg">
                  {field.options.map((option) => <option key={option}>{option}</option>)}
                </select>
                <FiChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2" />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col border-t border-line p-[clamp(20px,3vw,44px)] lg:border-t-0 lg:border-l">
        <h4 className="heading text-[clamp(1.4rem,2vw,1.9rem)]">Change history</h4>
        <ol className="mt-5 max-h-[24rem] overflow-y-auto" aria-live="polite" tabIndex={0} aria-label="Change history entries">
          {entries.map((entry) => (
            <li key={entry.id} className={`border-t border-line py-4 ${entry.who === "You" ? "motion-safe:animate-[arrive_0.45s_ease-out]" : ""}`}>
              <p className="flex flex-wrap justify-between gap-x-4 text-[0.95rem] text-soft">
                <span><strong className={entry.who === "You" ? "text-accent" : "text-fg"}>{entry.who}</strong> changed {entry.field.toLowerCase()}</span>
                <span>{entry.when}</span>
              </p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 font-medium">
                <span className="text-soft line-through decoration-1">{entry.from}</span>
                <FiArrowRight aria-label="to" className="text-accent" />
                <span>{entry.to}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
