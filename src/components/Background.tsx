import { education, leadership } from "@/content/portfolio";

export function Background() {
  return (
    <section id="education" className="tone-paper band border-t border-line">
      <div className="wrap grid gap-x-[48px] gap-y-16 lg:grid-cols-2">
        <div>
          <h2 className="heading text-[clamp(1.6rem,2.4vw,2.2rem)] text-accent">Education</h2>
          <p className="display mt-5 text-[clamp(min(11vw,2rem),3.7vw,3.5rem)]">{education.school}</p>
          <p className="mt-5 text-[1.15rem]">{education.program}</p>
          <p className="text-soft">{education.focus}</p>
          <p className="text-soft">{education.dates}</p>
        </div>
        <div>
          <h2 className="heading text-[clamp(1.6rem,2.4vw,2.2rem)] text-accent">Leadership</h2>
          <p className="display mt-5 text-[clamp(min(11vw,2rem),3.7vw,3.5rem)]">{leadership.organization}</p>
          <p className="mt-5 text-[1.15rem]">{leadership.role}</p>
          <p className="max-w-[32em] text-soft">{leadership.text}</p>
          <p className="text-soft">{leadership.dates}</p>
        </div>
      </div>
    </section>
  );
}
