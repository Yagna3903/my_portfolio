import { profile } from "@/content/portfolio";

export function About() {
  const [first, ...rest] = profile.about;
  return (
    <section id="about" className="tone-paper band">
      <div className="wrap grid gap-x-[48px] gap-y-8 lg:grid-cols-12">
        <h2 className="display section-title lg:col-span-4">About</h2>
        <div className="lg:col-span-8">
          <p className="text-[clamp(1.4rem,2.5vw,2.25rem)] font-[480] leading-[1.3] tracking-[-0.02em] text-pretty">{first}</p>
          {rest.map((text) => (
            <p key={text} className="mt-7 max-w-[44em] text-[clamp(1.06rem,1.35vw,1.25rem)] text-soft text-pretty">{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
