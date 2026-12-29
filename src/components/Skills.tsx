import { skills } from "@/content/portfolio";

export function Skills() {
  return (
    <section id="skills" className="tone-paper band border-t border-line">
      <div className="wrap">
        <h2 className="display section-title">Skills</h2>
        <dl className="mt-[clamp(32px,4vw,64px)]">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-x-[48px] gap-y-2 border-t border-line py-7 lg:grid-cols-12">
              <dt className="text-[1.1rem] font-semibold text-accent lg:col-span-4 lg:pt-1.5">{group}</dt>
              <dd className="heading flex flex-wrap gap-x-[1.1em] gap-y-1.5 text-[clamp(1.2rem,1.95vw,1.75rem)] !font-[520] lg:col-span-8">
                {items.map((item) => <span key={item}>{item}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
